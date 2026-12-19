import { validVote, ratingStore } from "../lib/ratings.js";

const ratings = ratingStore("votes/v1/");

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "GET") {
      const summary = await ratings.summary();
      res.setHeader("Vercel-CDN-Cache-Control", "public, s-maxage=20");
      return res.status(200).json(summary);
    }
    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).end();
    }
    if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || "") ||
        Number(req.headers["content-length"]) > 256 || !validVote(req.body)) {
      return res.status(400).json({ accepted: false });
    }
    await ratings.submit(req.body);
    return res.status(200).json({ accepted: true });
  } catch {
    return res.status(503).json({ error: "Ratings temporarily unavailable." });
  }
}
