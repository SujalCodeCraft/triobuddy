import { createHash, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "triobuddy_admin_session";

function getAdminPassword(): string | undefined {
  return process.env.ADMIN_PASSWORD;
}

// Deterministic, non-reversible session token derived from the admin password.
// This is a single-shared-password gate suited to a small internal tool —
// swap for a real auth provider (e.g. NextAuth) if you need multiple admins,
// audit trails, or the ability to revoke individual sessions.
export function getExpectedSessionToken(): string | null {
  const password = getAdminPassword();
  if (!password) return null;
  return createHash("sha256").update(password).digest("hex");
}

export function verifyPassword(candidate: string): boolean {
  const password = getAdminPassword();
  if (!password || !candidate) return false;

  const candidateBuf = Buffer.from(candidate);
  const expectedBuf = Buffer.from(password);
  if (candidateBuf.length !== expectedBuf.length) return false;

  return timingSafeEqual(candidateBuf, expectedBuf);
}

export function isValidSessionToken(token: string | undefined): boolean {
  const expected = getExpectedSessionToken();
  if (!expected || !token) return false;

  const tokenBuf = Buffer.from(token);
  const expectedBuf = Buffer.from(expected);
  if (tokenBuf.length !== expectedBuf.length) return false;

  return timingSafeEqual(tokenBuf, expectedBuf);
}
