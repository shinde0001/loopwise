import { NextResponse } from "next/server";
import type { z } from "zod";
import { auth, origins } from "./auth";

type User = { id: string; name: string };

/**
 * Wraps every API route: only our own pages may call it, the user must be signed
 * in, and the body must have the right shape. Running code matters most here, so
 * a page on another website must never reach it.
 */
export function route<T>(schema: z.ZodType<T>, handler: (body: T, user: User) => Promise<unknown>) {
  return async (req: Request) => {
    const origin = req.headers.get("origin");
    if (!origin || !origins.includes(origin)) return NextResponse.json({ error: "Not allowed from this address." }, { status: 403 });
    const session = await auth().api.getSession({ headers: req.headers });
    if (!session) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
    const text = await req.text();
    if (text.length > 200_000) return NextResponse.json({ error: "That is too large." }, { status: 413 });
    let json: unknown;
    try { json = JSON.parse(text); } catch { json = undefined; }
    const body = schema.safeParse(json);
    if (!body.success) return NextResponse.json({ error: "The request was not understood." }, { status: 400 });
    try {
      return NextResponse.json(await handler(body.data, session.user));
    } catch (e) {
      console.error(e);
      return NextResponse.json({ error: "Something went wrong on the server. Please try again." }, { status: 500 });
    }
  };
}
