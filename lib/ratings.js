import { createHash } from "node:crypto";
import { put, list, head } from "@vercel/blob";

export function validVote(body) {
  return typeof body?.id === "string" && /^[a-f0-9]{12}4[a-f0-9]{3}[89ab][a-f0-9]{15}$/.test(body.id)
    && Number.isFinite(body.stars) && body.stars >= 1 && body.stars <= 5
    && Number.isInteger(body.stars * 10);
}

// Legacy records used one byte per whole star. New records use tenths.
function tenths(size) {
  if (size >= 1 && size <= 5) return size * 10;
  return size >= 10 && size <= 50 ? size : 0;
}

export function ratingStore(prefix, storage = { put, list, head }) {
  return {
    async submit({ id, stars }) {
      const key = prefix + createHash("sha256").update(id).digest("hex") + ".txt";
      if (!validVote({id, stars})) throw new RangeError("Invalid rating");
      try {
        await storage.put(key, "*".repeat(stars * 10), {
          access: "private", addRandomSuffix: false, allowOverwrite: false,
          contentType: "text/plain"
        });
      } catch (error) {
        // A response may have been lost after the first write. Never overwrite it.
        const existing = await storage.head(key);
        if (existing.pathname !== key || !tenths(existing.size)) throw error;
      }
    },
    async summary() {
      let count = 0, total = 0, cursor;
      do {
        const page = await storage.list({ prefix, cursor, limit: 1000 });
        for (const { size } of page.blobs) {
          const points = tenths(size);
          if (points) { count++; total += points; }
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      return { count, average: count ? Math.round(total / count) / 10 : null };
    }
  };
}
