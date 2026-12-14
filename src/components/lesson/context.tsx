"use client";
import { createContext, useContext } from "react";
import type { PublicExercise, PublicQuestion } from "@/lib/content/public";
import type { Language } from "@/lib/runner/types";

export interface LessonView {
  ref: { language: Language; level: string; lesson: string };
  title: string; courseTitle: string;
  example: { code: string; stdin: string; lines: Record<string, string> };
  demos: Record<string, { code: string; stdin: string }>;
  asks: PublicQuestion[];
  check: PublicQuestion[];
  exercises: PublicExercise[];
  ownWordsPrompt: string;
  requiredTitles: Record<string, string>;
  next: { title: string; href: string | null } | null;
  mapHref: string;
}
export interface LessonState {
  view: LessonView;
  solved: Set<string>;
  markSolved: (id: string) => void;
  checkScore: number | null;
  setCheckScore: (score: number) => void;
  complete: boolean;
  setComplete: (done: boolean) => void;
  goTo: (step: string) => void;
}
export const LessonContext = createContext<LessonState | null>(null);
export function useLesson() {
  const c = useContext(LessonContext);
  if (!c) throw new Error("Lesson parts must be inside a lesson");
  return c;
}
