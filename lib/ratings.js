import { createHash } from "node:crypto";
import { put, list, head } from "@vercel/blob";

export function validVote(body) {
  return typeof body?.id === "string" && /^[a-f0-9]{12}4[a-f0-9]{3}[89ab][a-f0-9]{15}$/.test(body.id)
    && Number.isInteger(body.stars) && body.stars >= 1 && body.stars <= 5;
}

export function ratingStore(prefix, storage = { put, list, head }) {
  return {
    async submit({ id, stars }) {
      const key = prefix + createHash("sha256").update(id).digest("hex") + ".txt";
      // Each private file contains one ASCII star per point. Listing sizes gives
      // the exact total without exposing IDs or downloading individual votes.
      try {
        await storage.put(key, "*".repeat(stars), {
          access: "private", addRandomSuffix: false, allowOverwrite: false,
          contentType: "text/plain"
        });
      } catch (error) {
        // A response may have been lost after the first write. Never overwrite it.
        const existing = await storage.head(key);
        if (existing.pathname !== key || existing.size < 1 || existing.size > 5) throw error;
      }
    },
    async summary() {
      let count = 0, total = 0, cursor;
      do {
        const page = await storage.list({ prefix, cursor, limit: 1000 });
        for (const { size } of page.blobs) {
          if (size >= 1 && size <= 5) { count++; total += size; }
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      return { count, average: count ? Math.round(total * 10 / count) / 10 : null };
    }
  };
}
