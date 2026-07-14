import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { validateCredentials } from "@/lib/auth";
import { SessionData, defaultSession, sessionOptions } from "@/lib/session";

const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "Email or username is required")
    .max(255, "Email or username is too long"),
  password: z
    .string()
    .min(1, "Password is required")
    .max(128, "Password is too long"),
});

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }

  const { identifier, password } = parsed.data;
  const result = validateCredentials(identifier, password);

  if (!result.valid) {
    return NextResponse.json(
      { error: "Invalid username or password" },
      { status: 401 }
    );
  }

  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  session.isAuthenticated = true;
  session.username = result.username;
  await session.save();

  return NextResponse.json({ ok: true });
}
