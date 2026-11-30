const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

function getUrl(value: string): URL | null {
  try {
    return new URL(value.trim());
  } catch {
    return null;
  }
}

export function isSafeHttpsUrl(value: string): boolean {
  const url = getUrl(value);
  return Boolean(
    url &&
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.hostname.length > 0,
  );
}

export function getYouTubeVideoId(value: string): string | null {
  const url = getUrl(value);
  if (!url || url.protocol !== "https:" || !YOUTUBE_HOSTS.has(url.hostname.toLowerCase())) {
    return null;
  }

  const host = url.hostname.toLowerCase();
  let id = "";

  if (host === "youtu.be") {
    id = url.pathname.split("/").filter(Boolean)[0] ?? "";
  } else if (url.pathname === "/watch") {
    id = url.searchParams.get("v") ?? "";
  } else {
    const pathMatch = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
    id = pathMatch?.[1] ?? "";
  }

  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}

export function getYouTubeEmbedUrl(value?: string): string | null {
  if (!value) return null;
  const id = getYouTubeVideoId(value);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
}
