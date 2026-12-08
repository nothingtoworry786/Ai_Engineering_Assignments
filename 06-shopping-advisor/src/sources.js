const URL_PATTERN = /https?:\/\/[^\s<>()\[\]"'`*]+/g;

const normalize = (url) => url.replace(/[.,;:!?]+$/, "").replace(/\/+$/, "");

/** URLs that successful search calls actually returned during this run. */
export function retrievedUrls(messages) {
  const urls = new Set();
  for (const message of messages) {
    if (message.type !== "tool" || message.status === "error") continue;
    let data;
    try {
      data = JSON.parse(message.text);
    } catch {
      continue;
    }
    for (const result of data?.results ?? []) {
      if (typeof result.url === "string") urls.add(normalize(result.url));
    }
  }
  return urls;
}

/**
 * Removes links the search did not return, and makes sure the answer
 * carries at least one link that it did return.
 */
export function enforceSources(text, urls) {
  let cited = 0;
  const cleaned = text.replace(URL_PATTERN, (match) => {
    const url = normalize(match);
    if (!urls.has(url)) return "[unverified link removed]";
    cited += 1;
    return match;
  });
  if (cited > 0 || urls.size === 0) return cleaned;
  const list = [...urls].slice(0, 5).map((url) => `- ${url}`);
  return `${cleaned}\n\nSources retrieved by search:\n${list.join("\n")}`;
}
