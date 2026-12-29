import type { Language, TraceResult } from "@/lib/runner/types";
import demos from "../../../content/demo/demos.json";
import mistakes from "../../../content/demo/mistakes.json";

/** A program that was really run, with one plain sentence for every step. */
/** Without a step view (Rust), `output` holds what the program really printed instead of `trace`. */
export interface Demo { language: Language; name: string; code: string; trace?: TraceResult; output?: string; say: string[] }
/** A typical mistake: what the compiler says, and what it means. */
export interface Mistake { title: string; language?: Language; code: string; line: number; raw: string; say: string; why: string; fix: string }

export const getDemos = () => demos as unknown as Demo[];
export const getMistakes = () => mistakes as Mistake[];
