import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { validVote, ratingStore } from "../lib/ratings.js";
import { installerDownloads } from "../api/downloads.js";

const id = randomUUID().replaceAll("-", "");
test("only accepts one through five and a random UUID4", () => {
  for (const stars of [1, 2, 3, 3.5, 4, 4.4, 5]) assert.ok(validVote({ id, stars }));
  for (const stars of [-1, 0, 6, 3.55, "4", true, null]) assert.ok(!validVote({ id, stars }));
  assert.ok(!validVote({ id: "../vote", stars: 5 }));
  assert.ok(!validVote(null));
});

test("empty, concurrent duplicate, conflicting retry, multiple pages", async () => {
  const files = new Map();
  const db = ratingStore("test/", {
    async put(key, body, options) {
      assert.equal(options.access, "private");
      if (files.has(key) && !options.allowOverwrite) throw Error("exists");
      files.set(key, { pathname: key, size: body.length });
    },
    async head(key) { return files.get(key); },
    async list({cursor = 0}) {
      return { blobs: [...files.values()].slice(cursor, cursor + 1),
        cursor: cursor + 1, hasMore: cursor + 1 < files.size };
    }
  });
  assert.deepEqual(await db.summary(), {count: 0, average: null});
  await Promise.all([1, 1, 5].map(stars => db.submit({ id, stars })));
  assert.deepEqual(await db.summary(), {count: 1, average: 1});
  await db.submit({id: randomUUID().replaceAll("-", ""), stars: 4});
  assert.deepEqual(await db.summary(), {count: 2, average: 2.5});
  files.clear();
  await db.submit({id, stars: 4.4});
  await db.submit({id, stars: 4.4});
  assert.deepEqual(await db.summary(), {count: 1, average: 4.4});
  files.set("legacy", {size: 3});
  assert.deepEqual(await db.summary(), {count: 2, average: 3.7});
});

test("counts only published Windows installer assets across releases", async () => {
  const release = {assets: [{name: "GazeMouseSetup.exe", state: "uploaded", download_count: 3},
                            {name: "other.zip", state: "uploaded", download_count: 24}]};
  const pages = [Array(100).fill(release), [release, {...release,draft:true}, {...release,prerelease:true}]];
  assert.equal(await installerDownloads(async () => ({ok: true, json: () => pages.shift()})), 303);
  await assert.rejects(installerDownloads(async () => ({ok: false})));
});
