/**
 * Browser origins allowed to call the API: this server itself, plus the one
 * named in CORS_ORIGIN (comma-separated for several).
 *
 * The host is compared, not the scheme: behind a TLS proxy the app sees http
 * while the browser sends https. A page on another site cannot choose Host.
 */
export function isAllowedOrigin(origin: string, host: string | null): boolean {
  const configured = (process.env.CORS_ORIGIN ?? '')
    .split(',')
    .map(value => value.trim().replace(/\/$/, ''))
    .filter(Boolean);
  if (configured.includes(origin)) return true;
  try {
    const url = new URL(origin);
    return (url.protocol === 'https:' || url.protocol === 'http:') && !!host && url.host === host;
  } catch {
    return false;
  }
}
