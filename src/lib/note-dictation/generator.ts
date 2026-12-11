import { canonicalNoteForChroma } from "./notes";

export interface Challenge {
  note: string;
  pitchClass: string;
}

export const PROGRESSION_SEQUENCE = [
  "C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5",
  "B3", "A3", "G3", "F3", "E3", "D3", "C3", "B2", "A2", "G2", "F2", "E2", "D2", "C2",
  "C#4", "Eb4", "F#4", "Ab4", "Bb4", "C#3", "Eb3", "F#3", "Ab3", "Bb3",
];

export const MAX_LEVEL = PROGRESSION_SEQUENCE.length;

function randomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)] as T;
}

export function getNextNoteToUnlock(unlockedCount: number): string | null {
  return PROGRESSION_SEQUENCE[unlockedCount] ?? null;
}

export function getProgressionPool(unlockedCount: number): string[] {
  return PROGRESSION_SEQUENCE.slice(0, Math.max(2, Math.min(unlockedCount, PROGRESSION_SEQUENCE.length)));
}

export function generateChallenge(
  unlockedCount: number,
  history: string[] = [],
  customPool: string[] = [],
): Challenge {
  const pool = customPool.length > 0
    ? customPool
    : getProgressionPool(unlockedCount);

  if (pool.length === 0) throw new Error("No hay notas disponibles");

  const last = history[history.length - 1];
  const penultimate = history[history.length - 2];
  let selected: string;

  if (history.length >= 2 && last === penultimate && pool.length > 1) {
    const filtered = pool.filter((note) => note !== last);
    selected = randomItem(filtered.length > 0 ? filtered : pool);
  } else {
    selected = randomItem(pool);
  }

  return {
    note: selected,
    pitchClass: selected.replace(/-?\d+$/, ""),
  };
}

export function noteFromChroma(chroma: number, octave = 4): string {
  return canonicalNoteForChroma(chroma, octave);
}
