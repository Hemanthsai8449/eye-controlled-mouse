const releases = "https://api.github.com/repos/Hemanthsai8449/eye-controlled-mouse/releases?per_page=100";

export async function installerDownloads(get = fetch) {
  let total = 0;
  for (let page = 1; ; page++) {
    const response = await get(releases + "&page=" + page, {
      headers: { "User-Agent": "EyeControlledMouse-website", Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(6000)
    });
    if (!response.ok) throw Error("GitHub release data is unavailable");
    const batch = await response.json();
    for (const release of batch) {
      if (release.draft || release.prerelease) continue;
      for (const asset of release.assets) {
        if (asset.name === "GazeMouseSetup.exe" && asset.state === "uploaded") total += asset.download_count;
      }
    }
    if (batch.length < 100) return total;
  }
}

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();
  try {
    const downloads = await installerDownloads();
    res.setHeader("Vercel-CDN-Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
    return res.status(200).json({ downloads });
  } catch {
    return res.status(503).json({ error: "Download total temporarily unavailable." });
  }
}
