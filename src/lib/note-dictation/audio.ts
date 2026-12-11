import { noteToFrequency } from "./notes";

interface ActiveVoice {
  oscillator: OscillatorNode;
  gain: GainNode;
}

interface Partial {
  type: OscillatorType;
  ratio: number;
  gain: number;
}

const PARTIALS: Partial[] = [
  { type: "sine", ratio: 1, gain: 0.55 },
  { type: "sine", ratio: 2, gain: 0.18 },
  { type: "triangle", ratio: 3, gain: 0.08 },
];

class NoteAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private voices: ActiveVoice[] = [];

  get supported(): boolean {
    if (typeof window === "undefined") return false;
    return Boolean(window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext);
  }

  private ensureContext(): AudioContext {
    if (typeof window === "undefined") throw new Error("Audio no disponible");
    if (!this.context) {
      const AudioContextConstructor = window.AudioContext
        || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextConstructor) throw new Error("Audio no disponible");
      this.context = new AudioContextConstructor();
      this.master = this.context.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === "suspended") void this.context.resume();
    return this.context;
  }

  async unlock(): Promise<void> {
    const context = this.ensureContext();
    if (context.state === "suspended") await context.resume();
  }

  stop(): void {
    if (!this.context) return;
    const now = this.context.currentTime;
    for (const voice of this.voices) {
      try {
        voice.gain.gain.cancelScheduledValues(now);
        voice.gain.gain.setTargetAtTime(0, now, 0.02);
        voice.oscillator.stop(now + 0.12);
      } catch {}
    }
    this.voices = [];
  }

  play(note: string): void {
    const context = this.ensureContext();
    const master = this.master;
    if (!master) return;
    this.stop();
    const frequency = noteToFrequency(note);
    const now = context.currentTime;
    for (const partial of PARTIALS) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = partial.type;
      oscillator.frequency.setValueAtTime(frequency * partial.ratio, now);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(partial.gain, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(now);
      oscillator.stop(now + 2.5);
      this.voices.push({ oscillator, gain });
    }
  }
}

export const noteAudio = new NoteAudio();
