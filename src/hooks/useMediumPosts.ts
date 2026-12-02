import { useEffect, useState } from "react";
import type { BlogPost } from "@/types";

/** Medium has no CORS-enabled API, so its RSS feed is read through rss2json. */
const feedUrl = (handle: string) =>
  `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(`https://medium.com/feed/@${handle}`)}`;

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; posts: BlogPost[] };

interface Rss2JsonItem {
  title?: unknown;
  link?: unknown;
  pubDate?: unknown;
  categories?: unknown;
}

/** Only trust https links on medium.com — the feed is third-party data. */
const isSafeMediumLink = (link: unknown): link is string => {
  if (typeof link !== "string") return false;
  try {
    const url = new URL(link);
    return url.protocol === "https:" && (url.hostname === "medium.com" || url.hostname.endsWith(".medium.com"));
  } catch {
    return false;
  }
};

const toPost = (item: Rss2JsonItem): BlogPost | null => {
  if (typeof item.title !== "string" || !isSafeMediumLink(item.link)) return null;
  return {
    title: item.title,
    link: item.link,
    pubDate: typeof item.pubDate === "string" ? item.pubDate : "",
    categories: Array.isArray(item.categories) ? item.categories.filter((c): c is string => typeof c === "string") : [],
  };
};

export const useMediumPosts = (handle: string): State => {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetch(feedUrl(handle), { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ status?: string; items?: Rss2JsonItem[] }>;
      })
      .then((data) => {
        if (data.status !== "ok" || !Array.isArray(data.items)) throw new Error("Bad feed");
        const posts = data.items
          .map(toPost)
          .filter((p): p is BlogPost => p !== null)
          .sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate));
        setState({ status: "success", posts });
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          console.warn("Could not load Medium posts", err);
          setState({ status: "error" });
        }
      });
    return () => controller.abort();
  }, [handle]);

  return state;
};
