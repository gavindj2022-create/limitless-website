import { BANNED_PATTERNS } from "../lib/site-content.ts";

// Returns the banned matches found in a built HTML string.
// Drops <script>/<style> bodies (framework payloads) but keeps JSON-LD,
// and keeps attribute text (alt, content, title) so metadata is scanned.
export function scanHtml(html) {
  const text = html
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_m, attrs, body) =>
      /application\/ld\+json/i.test(attrs) ? ` ${body} ` : " ",
    );
  const hits = [];
  for (const re of BANNED_PATTERNS) {
    const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
    for (const m of text.matchAll(new RegExp(re.source, flags))) hits.push(m[0]);
  }
  return hits;
}
