import { createHash, timingSafeEqual } from "node:crypto";

// Vergelijkt de header "Authorization: Bearer <token>" met het echte token.
// timingSafeEqual is altijd even snel, zodat je aan de tijd niet kunt afleiden
// hoeveel tekens er goed zijn. Door de hash zijn beide kanten even lang.
export function hasValidToken(header: string | null, token: string): boolean {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(header ?? ""), hash(`Bearer ${token}`));
}
