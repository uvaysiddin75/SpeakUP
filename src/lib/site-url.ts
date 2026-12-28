/** The address people should see in links. On Vercel it is the main domain, also on a preview. */
export function siteUrl(headers?: Headers) {
  const main = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? (process.env.VERCEL ? "speakup-gold.vercel.app" : null);
  if (main) return `https://${main}`;
  const host = headers?.get("host") ?? "localhost:3000";
  return `${host.startsWith("localhost") ? "http" : "https"}://${host}`;
}
