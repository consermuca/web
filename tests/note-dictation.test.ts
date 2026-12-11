import { describe, expect, test } from "bun:test";
import { PROGRESSION_SEQUENCE, generateChallenge, getNextNoteToUnlock, getProgressionPool } from "../src/lib/note-dictation/generator";
import { chromaOf, chromasForNotes, noteLabel, noteToFrequency, parseNote } from "../src/lib/note-dictation/notes";

describe("notas y enarmonía", () => {
  test("las grafías enarmónicas comparten chroma", () => {
    expect(chromaOf("C#")).toBe(chromaOf("Db"));
    expect(chromaOf("A#")).toBe(chromaOf("Bb"));
    expect(chromaOf("E#")).toBe(chromaOf("F"));
    expect(chromaOf("Cb")).toBe(chromaOf("B"));
  });

  test("parsea octava, MIDI y frecuencia", () => {
    expect(parseNote("C4")?.midi).toBe(60);
    expect(parseNote("A4")?.midi).toBe(69);
    expect(noteToFrequency("A4")).toBeCloseTo(440, 5);
    expect(noteToFrequency("C4")).toBeCloseTo(261.6256, 3);
  });

  test("etiqueta la nota en latín y anglosajón", () => {
    expect(noteLabel("Eb4")).toContain("Mi♭4");
    expect(noteLabel("Eb4")).toContain("E♭4");
  });
});

describe("generador de dictado", () => {
  test("el modo progresivo empieza con Do y Re", () => {
    for (let index = 0; index < 25; index += 1) {
      const challenge = generateChallenge(2);
      expect(["C4", "D4"]).toContain(challenge.note);
    }
  });

  test("respeta el pool personalizado", () => {
    for (let index = 0; index < 25; index += 1) {
      const challenge = generateChallenge(2, [], ["F#4", "Bb4"]);
      expect(["F#4", "Bb4"]).toContain(challenge.note);
    }
  });

  test("no repite la misma nota dos veces seguidas", () => {
    const challenge = generateChallenge(2, ["C4", "C4"]);
    expect(challenge.note).toBe("D4");
  });

  test("la siguiente nota de la progresión avanza y termina", () => {
    expect(getNextNoteToUnlock(2)).toBe(PROGRESSION_SEQUENCE[2]);
    expect(getNextNoteToUnlock(PROGRESSION_SEQUENCE.length)).toBeNull();
  });

  test("el pool de progresión crece con el nivel", () => {
    expect(getProgressionPool(2)).toEqual(["C4", "D4"]);
    expect(getProgressionPool(3)).toContain("E4");
  });

  test("las opciones agrupan octavas por clase de altura", () => {
    expect(chromasForNotes(["C4", "C5", "D4"])).toEqual([0, 2]);
  });
});
