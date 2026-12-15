import { expect, it } from "vitest";
import { streak } from "../../src/lib/mastery/stats";
import { INTERVALS } from "../../src/lib/mastery/review";

const DAY = 86_400_000;
const now = new Date("2026-12-15T12:00:00");
const today = Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / DAY);
const days = (...back: number[]) => new Set(back.map((b) => today - b));

it("counts days in a row and forgives one rest day a week", () => {
  expect(streak(days(), now)).toBe(0);
  expect(streak(days(0, 1, 2), now)).toBe(3);
  expect(streak(days(1, 2), now)).toBe(2); // today is not over yet
  expect(streak(days(0, 1, 3, 4), now)).toBe(4); // one rest day
  expect(streak(days(0, 2, 4), now)).toBe(2); // two rest days close together: only the first one is free
  expect(streak(days(0, 1, 2, 3, 4, 5, 6, 8, 9), now)).toBe(9); // a rest day after a full week
  expect(streak(days(0, 1, 4), now)).toBe(2); // two missing days in a row break it
});

it("uses the planned review gaps", () => {
  expect(INTERVALS).toEqual([1, 3, 7, 16, 35]);
});
