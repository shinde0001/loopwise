"use client";
import { call } from "./call";

/** The Gemini key lives only in this browser. Each request carries it through our server to Google. */
export const KEY = "gemini-key", MODEL = "gemini-model";
export const DEFAULT_MODEL = "gemini-3.1-flash-lite";
export const tutorKey = () => (typeof localStorage === "undefined" ? null : localStorage.getItem(KEY));
export const tutorModel = () => localStorage.getItem(MODEL) || DEFAULT_MODEL;

export type Reply = { text: string; problem?: string };
export const askTutor = (body: Record<string, unknown>) =>
  call<Reply>("/api/tutor", { ...body, key: tutorKey(), model: tutorModel() });
