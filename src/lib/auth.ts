export function validateCredentials(
  identifier: string,
  password: string
): { valid: boolean; username: string } {
  const demoUser = process.env.DEMO_USER ?? "";
  const demoPassword = process.env.DEMO_PASSWORD ?? "";

  if (!demoUser || !demoPassword) {
    return { valid: false, username: "" };
  }

  const normalizedIdentifier = identifier.trim().toLowerCase();
  const normalizedDemoUser = demoUser.trim().toLowerCase();

  const identifierMatches =
    normalizedIdentifier === normalizedDemoUser ||
    normalizedIdentifier === normalizedDemoUser.split("@")[0];

  if (identifierMatches && password === demoPassword) {
    return { valid: true, username: demoUser };
  }

  return { valid: false, username: "" };
}
