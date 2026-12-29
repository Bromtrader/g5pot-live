import type { Episode } from "./types";
import { PLACEHOLDER_EPISODES } from "./placeholders";

const HANDLE = process.env.NEXT_PUBLIC_YOUTUBE_HANDLE ?? "@hhthepriest";

async function resolveChannelId(): Promise<string | null> {
  if (process.env.YOUTUBE_CHANNEL_ID) return process.env.YOUTUBE_CHANNEL_ID;
  try {
    const res = await fetch(`https://www.youtube.com/${HANDLE}`, {
      headers: { "user-agent": "Mozilla/5.0" },
      next: { revalidate: 86400 },
    });
    const html = await res.text();
    const m = html.match(/"channelId":"(UC[\w-]+)"/) ?? html.match(/channel\/(UC[\w-]+)/);
    return m?.[1] ?? null;
  } catch {
    return null;
  }
}

function parseRss(xml: string): Episode[] {
  const entries = xml.split("<entry>").slice(1);
  return entries.map((e) => {
    const id = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? "";
    const title = e.match(/<title>([^<]+)<\/title>/)?.[1] ?? "Untitled";
    const publishedAt = e.match(/<published>([^<]+)<\/published>/)?.[1] ?? "";
    return {
      id,
      title: title.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
      publishedAt,
      thumbnail: id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "",
      url: id ? `https://www.youtube.com/watch?v=${id}` : `https://youtube.com/${HANDLE}`,
    };
  }).filter((e) => e.id);
}

/** Latest episodes, newest first, via YouTube RSS. Falls back to marked placeholders. */
export async function getEpisodes(limit = 15): Promise<Episode[]> {
  const channelId = await resolveChannelId();
  if (!channelId) return PLACEHOLDER_EPISODES;
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return PLACEHOLDER_EPISODES;
    const eps = parseRss(await res.text())
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .slice(0, limit);
    return eps.length ? eps : PLACEHOLDER_EPISODES;
  } catch {
    return PLACEHOLDER_EPISODES;
  }
}
