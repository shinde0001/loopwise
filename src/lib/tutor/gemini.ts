/** Talks to Gemini with the student's own key. The key is used for this one request and never stored or logged. */
export const DEFAULT_MODEL = "gemini-3.1-flash-lite";
const BASE = process.env.LOOPWISE_GEMINI_URL ?? "https://generativelanguage.googleapis.com";

export type TutorProblem = "bad_key" | "limit" | "model" | "offline" | "blocked" | "unproved" | "other";
export class TutorError extends Error {
  constructor(public kind: TutorProblem) { super(kind); }
}
export const PROBLEM_TEXT: Record<TutorProblem, string> = {
  bad_key: "Gemini did not accept your key. Check it in Settings.",
  limit: "Your free Gemini limit is used up for now. Wait a minute, or try again tomorrow. Hints and solutions without AI still work.",
  model: "This Gemini model is not available for your key. Choose another model in Settings.",
  offline: "Gemini could not be reached. Check your internet connection.",
  blocked: "Gemini did not answer this question. Try to ask it in another way.",
  unproved: "The new exercise did not pass our own test, so we do not show it. Please try again.",
  other: "Gemini had a problem. Please try again.",
};

export interface Message { role: "user" | "model"; text: string }

export async function ask(o: { key: string; model: string; system: string; messages: Message[]; json?: boolean; fetcher?: typeof fetch }): Promise<string> {
  let res: Response;
  try {
    res = await (o.fetcher ?? fetch)(`${BASE}/v1beta/models/${encodeURIComponent(o.model)}:generateContent`, {
      method: "POST",
      // In a header, not in the address, so it never appears in a log line.
      headers: { "content-type": "application/json", "x-goog-api-key": o.key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: o.system }] },
        contents: o.messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
        generationConfig: o.json ? { temperature: 0.9, maxOutputTokens: 4_000, responseMimeType: "application/json" } : { temperature: 0.4, maxOutputTokens: 900 },
      }),
      signal: AbortSignal.timeout(o.json ? 60_000 : 30_000),
    });
  } catch {
    throw new TutorError("offline");
  }
  if (res.status === 429) throw new TutorError("limit");
  if (res.status === 404) throw new TutorError("model");
  if (res.status === 400 || res.status === 401 || res.status === 403) {
    const t = await res.text().catch(() => "");
    throw new TutorError(/API_KEY|api key|PERMISSION|UNAUTHENTICATED/i.test(t) || res.status !== 400 ? "bad_key" : "other");
  }
  if (!res.ok) throw new TutorError("other");
  const data = await res.json().catch(() => null) as { candidates?: { content?: { parts?: { text?: string }[] } }[] } | null;
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
  if (!text) throw new TutorError("blocked");
  return text;
}
