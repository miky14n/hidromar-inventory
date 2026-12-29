import { createNeonAuth } from "@neon/auth/next/server";

let auth: ReturnType<typeof createNeonAuth> | undefined;

export function getAuth() {
  if (auth) return auth;

  const baseUrl = process.env.NEON_AUTH_BASE_URL;
  const secret = process.env.NEON_AUTH_COOKIE_SECRET;
  if (!baseUrl) throw new Error("Falta NEON_AUTH_BASE_URL.");
  if (!secret) throw new Error("Falta NEON_AUTH_COOKIE_SECRET.");

  auth = createNeonAuth({ baseUrl, cookies: { secret } });
  return auth;
}
