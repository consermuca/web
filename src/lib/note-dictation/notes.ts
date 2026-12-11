export interface ParsedNote {
  letter: string;
  accidental: string;
  octave: number;
  pitchClass: string;
  chroma: number;
  midi: number;
}

export const PITCH_CLASS_BUTTONS = [
  { chroma: 0, latin: "Do", anglo: "C" },
  { chroma: 1, latin: "Do♯ / Re♭", anglo: "C♯ / D♭" },
  { chroma: 2, latin: "Re", anglo: "D" },
  { chroma: 3, latin: "Re♯ / Mi♭", anglo: "D♯ / E♭" },
  { chroma: 4, latin: "Mi", anglo: "E" },
  { chroma: 5, latin: "Fa", anglo: "F" },
  { chroma: 6, latin: "Fa♯ / Sol♭", anglo: "F♯ / G♭" },
  { chroma: 7, latin: "Sol", anglo: "G" },
  { chroma: 8, latin: "Sol♯ / La♭", anglo: "G♯ / A♭" },
  { chroma: 9, latin: "La", anglo: "A" },
  { chroma: 10, latin: "La♯ / Si♭", anglo: "A♯ / B♭" },
  { chroma: 11, latin: "Si", anglo: "B" },
] as const;

const LETTER_SEMITONES: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

const LATIN_LETTER: Record<string, string> = {
  C: "Do",
  D: "Re",
  E: "Mi",
  F: "Fa",
  G: "Sol",
  A: "La",
  B: "Si",
};

const CANONICAL_PITCH_CLASSES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

function accidentalOffset(accidental: string): number {
  let offset = 0;
  for (const symbol of accidental) {
    if (symbol === "#") offset += 1;
    if (symbol === "b") offset -= 1;
  }
  return offset;
}

function parsePitchClass(pitchClass: string): { letter: string; accidental: string } {
  const match = /^([A-Ga-g])([#b]{0,2})$/.exec(pitchClass.trim());
  if (!match) throw new Error(`Clase de altura inválida: ${pitchClass}`);
  return {
    letter: match[1].toUpperCase(),
    accidental: match[2] ?? "",
  };
}

export function chromaOf(pitchClass: string): number {
  const { letter, accidental } = parsePitchClass(pitchClass);
  const base = LETTER_SEMITONES[letter];
  if (base === undefined) throw new Error(`Nota inválida: ${pitchClass}`);
  return ((base + accidentalOffset(accidental)) % 12 + 12) % 12;
}

export function chromasForNotes(notes: string[]): number[] {
  const chromas = notes
    .map((note) => parseNote(note)?.chroma)
    .filter((value): value is number => value !== undefined);
  return Array.from(new Set(chromas)).sort((a, b) => a - b);
}

export function parseNote(note: string): ParsedNote | null {
  const match = /^([A-Ga-g])([#b]{0,2})(-?\d+)$/.exec(note.trim());
  if (!match) return null;
  const letter = match[1].toUpperCase();
  const accidental = match[2] ?? "";
  const octave = Number(match[3]);
  const chroma = chromaOf(`${letter}${accidental}`);
  return {
    letter,
    accidental,
    octave,
    pitchClass: `${letter}${accidental}`,
    chroma,
    midi: (octave + 1) * 12 + chroma,
  };
}

export function noteToFrequency(note: string): number {
  const parsed = parseNote(note);
  if (!parsed) throw new Error(`Nota inválida: ${note}`);
  return 440 * 2 ** ((parsed.midi - 69) / 12);
}

export function canonicalNoteForChroma(chroma: number, octave = 4): string {
  const index = ((chroma % 12) + 12) % 12;
  const pitchClass = CANONICAL_PITCH_CLASSES[index] ?? "C";
  return `${pitchClass}${octave}`;
}

export function noteLabel(note: string): string {
  const parsed = parseNote(note);
  if (!parsed) return note;
  const latin = LATIN_LETTER[parsed.letter] ?? parsed.letter;
  const latinAccidental = parsed.accidental.replace(/#/g, "♯").replace(/b/g, "♭");
  const angloAccidental = parsed.accidental.replace(/#/g, "♯").replace(/b/g, "♭");
  return `${latin}${latinAccidental}${parsed.octave} (${parsed.letter}${angloAccidental}${parsed.octave})`;
}

export function pitchClassButton(chroma: number) {
  const button = PITCH_CLASS_BUTTONS.find((item) => item.chroma === chroma);
  if (!button) throw new Error(`Clase de altura inválida: ${chroma}`);
  return button;
}
