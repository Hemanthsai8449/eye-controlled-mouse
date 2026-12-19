// Exercise the real store in an isolated prefix, never in the public rating tally.
import { randomUUID } from "node:crypto";
import { list, del } from "@vercel/blob";
import { ratingStore } from "../lib/ratings.js";
import assert from "node:assert/strict";
const prefix = "checks/" + randomUUID() + "/";
const db = ratingStore(prefix);
try {
  const id = randomUUID().replaceAll("-", "");
  await db.submit({ id, stars: 2 });
  await db.submit({ id, stars: 5 });
  await db.submit({ id: randomUUID().replaceAll("-", ""), stars: 5 });
  assert.deepEqual(await db.summary(), { count: 2, average: 3.5 });
  console.log("Private rating storage and duplicate rejection passed.");
} finally {
  const { blobs } = await list({ prefix });
  for (const blob of blobs) if (blob.pathname.startsWith(prefix)) await del(blob.url);
}
