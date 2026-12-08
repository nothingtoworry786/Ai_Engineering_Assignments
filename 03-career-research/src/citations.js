const LINK = /https?:\/\/[^\s<>()\[\]"'`*]+/g;

const clean = (url) => url.replace(/[.,;:!?]+$/, "").replace(/\/+$/, "");

/** Every URL returned by a search call that succeeded. */
export function collectUrls(messages) {
  const found = new Set();
  for (const message of messages) {
    if (message.type !== "tool" || message.status === "error") continue;
    let payload;
    try {
      payload = JSON.parse(message.text);
    } catch {
      continue;
    }
    for (const hit of payload?.results ?? []) {
      if (typeof hit.url === "string") found.add(clean(hit.url));
    }
  }
  return found;
}

/**
 * Drops any link the search never returned, and adds the real ones
 * when the answer ends up citing none.
 */
export function keepRealLinks(text, urls) {
  let cited = 0;
  const cleaned = text.replace(LINK, (match) => {
    if (!urls.has(clean(match))) return "[unverified link removed]";
    cited += 1;
    return match;
  });
  if (cited > 0 || urls.size === 0) return cleaned;
  const list = [...urls].slice(0, 5).map((url) => `- ${url}`);
  return `${cleaned}\n\nSources retrieved by search:\n${list.join("\n")}`;
}
