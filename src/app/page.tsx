import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { SessionData, sessionOptions } from "@/lib/session";

export default async function HomePage() {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);

  if (session.isAuthenticated) {
    redirect("/welcome");
  }

  redirect("/login");
}
