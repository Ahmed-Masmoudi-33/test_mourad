import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { LogoutButton } from "./logout-button";
import { SessionData, sessionOptions } from "@/lib/session";

export default async function WelcomePage() {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);

  if (!session.isAuthenticated) {
    redirect("/login");
  }

  return (
    <main>
      <h1>Welcome here</h1>
      <p>You are logged in as <strong>{session.username}</strong>.</p>
      <p className="muted">Your session is active and will persist across page refreshes.</p>
      <LogoutButton />
    </main>
  );
}
