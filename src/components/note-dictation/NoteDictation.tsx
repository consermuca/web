import { For, Show, createMemo, createSignal, onCleanup, onMount } from "solid-js";
import { noteAudio } from "../../lib/note-dictation/audio";
import { getNextNoteToUnlock, getProgressionPool, generateChallenge, MAX_LEVEL, PROGRESSION_SEQUENCE, type Challenge } from "../../lib/note-dictation/generator";
import { PITCH_CLASS_BUTTONS, canonicalNoteForChroma, chromasForNotes, chromaOf, noteLabel } from "../../lib/note-dictation/notes";
import { ui, type UIKey } from "../../i18n/ui";
import { DEFAULT_LOCALE, type Locale } from "../../i18n/locales";

type Mode = "progressive" | "custom";
type View = "config" | "game";
type Feedback = "correct" | "wrong";

const STREAK_GOAL = 5;

function EarIcon() {
  return (
    <svg class="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
      <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
    </svg>
  );
}

function RepeatIcon() {
  return (
    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function NoteDictation({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const t = (key: UIKey) => ui[locale][key] ?? ui.es[key] ?? key;
  const [view, setView] = createSignal<View>("config");
  const [mode, setMode] = createSignal<Mode>("progressive");
  const [selectedChromas, setSelectedChromas] = createSignal<number[]>([0, 2]);
  const [unlockedCount, setUnlockedCount] = createSignal(2);
  const [streak, setStreak] = createSignal(0);
  const [history, setHistory] = createSignal<string[]>([]);
  const [challenge, setChallenge] = createSignal<Challenge | null>(null);
  const [feedback, setFeedback] = createSignal<Feedback | null>(null);
  const [revealed, setRevealed] = createSignal(false);
  const [lastAnswer, setLastAnswer] = createSignal<number | null>(null);
  const [announcement, setAnnouncement] = createSignal("");
  const [audioError, setAudioError] = createSignal("");
  const [audioSupported, setAudioSupported] = createSignal(true);

  let nextButton: HTMLButtonElement | undefined;
  let firstAnswerButton: HTMLButtonElement | undefined;
  let startButton: HTMLButtonElement | undefined;

  const customPool = createMemo(() => selectedChromas().map((chroma) => canonicalNoteForChroma(chroma, 4)));
  const activeChromas = createMemo(() => {
    if (mode() === "custom") return selectedChromas();
    return chromasForNotes(getProgressionPool(unlockedCount()));
  });
  const answerOptions = createMemo(() => {
    const chromas = new Set(activeChromas());
    return PITCH_CLASS_BUTTONS.filter((button) => chromas.has(button.chroma));
  });
  const nextNote = createMemo(() => getNextNoteToUnlock(unlockedCount()));
  const nextNoteLabel = createMemo(() => {
    const note = nextNote();
    return note ? noteLabel(note) : t("dictado.maxLevelShort");
  });

  const feedbackText = createMemo(() => {
    const current = challenge();
    if (!current || !revealed()) return "";
    return `${t("dictado.wasNote")} ${noteLabel(current.note)}.`;
  });

  onMount(() => {
    const supported = noteAudio.supported;
    setAudioSupported(supported);
    if (!supported) setAudioError(t("dictado.audioBrowserError"));
  });
  onCleanup(() => noteAudio.stop());

  const toggleChroma = (chroma: number) => {
    const current = selectedChromas();
    if (current.includes(chroma)) {
      if (current.length > 2) setSelectedChromas(current.filter((value) => value !== chroma));
      return;
    }
    setSelectedChromas([...current, chroma].sort((a, b) => a - b));
  };

  const playCurrent = () => {
    const current = challenge();
    if (!current) return;
    try {
      noteAudio.play(current.note);
      setAudioError("");
    } catch {
      setAudioError(t("dictado.audioPlayError"));
    }
  };

  const nextChallenge = () => {
    const pool = mode() === "custom" ? customPool() : [];
    const next = generateChallenge(unlockedCount(), history(), pool);
    setChallenge(next);
    setHistory((previous) => [...previous, next.note].slice(-2));
    setFeedback(null);
    setRevealed(false);
    setLastAnswer(null);
    setAnnouncement("");
    try {
      noteAudio.play(next.note);
      setAudioError("");
    } catch {
      setAudioError(t("dictado.audioPlayError"));
    }
    queueMicrotask(() => firstAnswerButton?.focus());
  };

  const start = async () => {
    setAudioError("");
    if (!noteAudio.supported) {
      setAudioSupported(false);
      setAudioError(t("dictado.audioBrowserError"));
      return;
    }
    try {
      await noteAudio.unlock();
    } catch {
      setAudioError(t("dictado.audioActivateError"));
      return;
    }
    setUnlockedCount(2);
    setStreak(0);
    setHistory([]);
    setView("game");
    nextChallenge();
  };

  const answer = (chroma: number) => {
    const current = challenge();
    if (!current || revealed()) return;
    setLastAnswer(chroma);
    const correct = chromaOf(current.pitchClass) === chroma;
    setRevealed(true);
    if (correct) {
      setFeedback("correct");
      if (mode() === "progressive") {
        const nextStreak = streak() + 1;
        if (nextStreak >= STREAK_GOAL) {
          const nextUnlocked = Math.min(unlockedCount() + 1, MAX_LEVEL);
          if (nextUnlocked > unlockedCount()) {
            setUnlockedCount(nextUnlocked);
            const unlockedNote = PROGRESSION_SEQUENCE[nextUnlocked - 1];
            if (unlockedNote) setAnnouncement(`${t("dictado.newNoteUnlocked")} ${noteLabel(unlockedNote)}.`);
          } else {
            setAnnouncement(t("dictado.maxLevel"));
          }
          setStreak(0);
        } else {
          setStreak(nextStreak);
        }
      }
    } else {
      setFeedback("wrong");
      setStreak(0);
    }
    queueMicrotask(() => nextButton?.focus());
  };

  const backToConfig = () => {
    noteAudio.stop();
    setView("config");
    setChallenge(null);
    setFeedback(null);
    setRevealed(false);
    setLastAnswer(null);
    setAnnouncement("");
    queueMicrotask(() => startButton?.focus());
  };

  const isCorrectAnswer = (chroma: number) => {
    const current = challenge();
    return Boolean(revealed() && current && chromaOf(current.pitchClass) === chroma);
  };

  const isWrongAnswer = (chroma: number) => Boolean(revealed() && lastAnswer() === chroma && feedback() === "wrong");

  const noteButtonClass = (chroma: number) => {
    const base = "flex min-h-20 flex-col items-center justify-center gap-0.5 rounded-xl border-2 px-2 py-3 text-center transition";
    if (isCorrectAnswer(chroma)) return `${base} border-brand-green-ink bg-brand-green/10 text-brand-green-ink`;
    if (isWrongAnswer(chroma)) return `${base} border-brand-red-ink bg-brand-red/10 text-brand-red-ink`;
    return `${base} border-line bg-paper text-ink hover:border-ink/40 hover:bg-surface disabled:cursor-not-allowed disabled:opacity-55`;
  };

  return (
    <Show when={view() === "config"} fallback={<Game />}>
      <Config />
    </Show>
  );

  function Config() {
    return (
      <div class="rounded-3xl border border-line bg-paper p-6 shadow-card sm:p-8">
        <p class="eyebrow text-brand-cyan-ink">{t("dictado.configEyebrow")}</p>
        <h2 class="display-title mt-3 text-4xl">{t("dictado.configTitle")}</h2>
        <p class="mt-3 max-w-2xl text-sm leading-7 text-muted">
          {t("dictado.configText")}
        </p>

        <div class="mt-8 grid gap-3 sm:grid-cols-2" role="group" aria-label={t("dictado.modeGroup")}>
          <button
            type="button"
            aria-pressed={mode() === "progressive"}
            onClick={() => setMode("progressive")}
            class={`rounded-2xl border-2 p-4 text-left transition ${mode() === "progressive" ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink hover:bg-surface"}`}
          >
            <span class="block text-sm font-extrabold">{t("dictado.modeProgressive")}</span>
            <span class="mt-1 block text-xs opacity-70">{t("dictado.modeProgressiveHint")}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode() === "custom"}
            onClick={() => setMode("custom")}
            class={`rounded-2xl border-2 p-4 text-left transition ${mode() === "custom" ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink hover:bg-surface"}`}
          >
            <span class="block text-sm font-extrabold">{t("dictado.modeCustom")}</span>
            <span class="mt-1 block text-xs opacity-70">{t("dictado.modeCustomHint")}</span>
          </button>
        </div>

        <Show when={mode() === "progressive"}>
          <div class="mt-6 rounded-2xl border border-line bg-surface p-5">
            <p class="text-sm leading-7 text-ink/80">{t("dictado.progressiveExplain")}</p>
            <p class="mt-2 text-xs text-muted">{t("dictado.nextInProgression")} {noteLabel(getNextNoteToUnlock(2) ?? "E4")}.</p>
          </div>
        </Show>

        <Show when={mode() === "custom"}>
          <div class="mt-6">
            <p class="text-sm font-bold">{t("dictado.selectAtLeastTwo")}</p>
            <div class="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              <For each={PITCH_CLASS_BUTTONS}>
                {(button) => (
                  <button
                    type="button"
                    aria-pressed={selectedChromas().includes(button.chroma)}
                    onClick={() => toggleChroma(button.chroma)}
                    class={`rounded-xl border-2 px-2 py-3 text-center transition ${selectedChromas().includes(button.chroma) ? "border-brand-cyan-ink bg-brand-cyan/10 text-brand-cyan-ink" : "border-line bg-paper text-ink hover:bg-surface"}`}
                  >
                    <span class="block text-sm font-extrabold leading-tight">{button.latin}</span>
                    <span class="mt-0.5 block text-[11px] font-semibold opacity-80">{button.anglo}</span>
                  </button>
                )}
              </For>
            </div>
            <p class="mt-3 text-xs text-muted">{selectedChromas().length} {t("dictado.notesSelected")}</p>
          </div>
        </Show>

        <Show when={audioError()}>
          <p role="alert" class="mt-6 rounded-xl border border-brand-red-ink bg-brand-red/10 px-4 py-3 text-sm font-semibold text-brand-red-ink">
            {audioError()}
          </p>
        </Show>

        <button
          ref={(element) => { startButton = element; }}
          type="button"
          onClick={() => void start()}
          disabled={!audioSupported() || (mode() === "custom" && selectedChromas().length < 2)}
          class="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-extrabold text-white transition hover:bg-brand-red-ink disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {t("dictado.start")} <ArrowRightIcon />
        </button>
        <p class="mt-3 text-xs text-muted">{t("dictado.audioActivates")}</p>
      </div>
    );
  }

  function Game() {
    return (
      <div class="rounded-3xl border border-line bg-paper p-6 shadow-card sm:p-8">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={backToConfig} class="rounded-full border border-ink/20 px-4 py-2 text-xs font-extrabold transition hover:bg-surface">
            {t("dictado.changeMode")}
          </button>
          <div class="text-right">
            <p class="eyebrow text-muted">{mode() === "progressive" ? `${t("dictado.level")} ${unlockedCount() - 1}` : t("dictado.custom")}</p>
            <p class="mt-1 text-sm font-bold">
              {mode() === "progressive" ? `${t("dictado.nextNote")} ${nextNoteLabel()}` : `${selectedChromas().length} ${t("dictado.activeNotes")}`}
            </p>
          </div>
        </div>

        <Show when={mode() === "progressive"}>
          <div class="mt-6 flex items-center gap-3">
            <p class="text-xs font-extrabold uppercase tracking-widest text-muted">{t("dictado.streak")}</p>
            <div class="flex flex-1 gap-1.5">
              <For each={Array.from({ length: STREAK_GOAL }, (_, index) => index)}>
                {(index) => (
                  <span class={`h-2 flex-1 rounded-full ${streak() > index ? "bg-brand-cyan-ink" : "bg-line"}`} />
                )}
              </For>
            </div>
            <span class="text-sm font-extrabold">{streak()}/{STREAK_GOAL}</span>
          </div>
        </Show>

        <div class="mt-6 rounded-2xl border border-line bg-surface p-5 text-center sm:p-8">
          <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-cyan/10 text-brand-cyan-ink">
            <EarIcon />
          </div>
          <p class="mt-4 text-sm text-muted">{t("dictado.listenPrompt")}</p>
          <button
            type="button"
            onClick={playCurrent}
            class="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-extrabold text-white transition hover:bg-brand-red-ink"
          >
            <RepeatIcon /> {t("dictado.hearAgain")}
          </button>
        </div>

        <div class="mt-5 min-h-16" role="status" aria-live="polite">
          <Show when={revealed()}>
            <div class={`rounded-2xl border-2 px-5 py-4 ${feedback() === "correct" ? "border-brand-green-ink bg-brand-green/10 text-brand-green-ink" : "border-brand-red-ink bg-brand-red/10 text-brand-red-ink"}`}>
              <p class="flex items-center gap-2 text-sm font-extrabold">
                {feedback() === "correct" ? <CheckIcon /> : <XIcon />}
                {feedback() === "correct" ? t("dictado.correct") : t("dictado.incorrect")}
              </p>
              <p class="mt-1 text-sm">{feedbackText()}</p>
              <Show when={announcement()}>
                <p class="mt-2 text-xs font-bold">{announcement()}</p>
              </Show>
            </div>
          </Show>
        </div>

        <p class="mt-5 text-xs font-extrabold uppercase tracking-widest text-muted">{t("dictado.chooseActiveNotes")}</p>
        <div class="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          <For each={answerOptions()}>
            {(button, index) => (
              <button
                ref={(element) => { if (index() === 0) firstAnswerButton = element; }}
                type="button"
                class={noteButtonClass(button.chroma)}
                onClick={() => answer(button.chroma)}
                disabled={revealed()}
                aria-label={`${button.latin} (${button.anglo})`}
              >
                <span class="text-base font-extrabold leading-tight">{button.latin}</span>
                <span class="mt-0.5 text-[11px] font-semibold opacity-80">{button.anglo}</span>
              </button>
            )}
          </For>
        </div>

        <Show when={revealed()}>
          <button
            ref={(element) => { nextButton = element; }}
            type="button"
            onClick={nextChallenge}
            class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-extrabold text-white transition hover:bg-brand-red-ink"
          >
            {t("dictado.nextNoteButton")} <ArrowRightIcon />
          </button>
        </Show>

        <Show when={audioError()}>
          <p role="alert" class="mt-5 rounded-xl border border-brand-red-ink bg-brand-red/10 px-4 py-3 text-sm font-semibold text-brand-red-ink">
            {audioError()}
          </p>
        </Show>
      </div>
    );
  }
}
