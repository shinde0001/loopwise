import { LocalRunner } from "./local";
import type { Runner } from "./types";

export const runner: Runner = new LocalRunner();
export * from "./types";
