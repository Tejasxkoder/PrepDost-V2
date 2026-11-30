import "server-only";

/**
 * Google OAuth Web client ID, read when the page is rendered (not at build time), so one Docker image
 * works for every domain. Empty means "Continue with Google" is simply not shown.
 */
export function getGoogleClientId(): string | undefined {
  return process.env.GOOGLE_CLIENT_ID?.trim() || undefined;
}
