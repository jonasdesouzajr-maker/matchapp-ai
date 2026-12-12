import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { projectRoot } from "./with-app-env.mjs";

const root = projectRoot();

function readSource(path) {
  return readFileSync(join(root, path), "utf8");
}

for (const host of ["jonas", "aureya"]) {
  test(`${host} voice clips and face plates are available in both companions`, () => {
    const lines = readSource("src/lib/lines.ts");
    const faces = readSource("src/lib/faces.ts");
    const localLines = readSource("python/web/app.js");
    const localPage = readSource("python/web/index.html");
    for (const line of ["greet", "feelgood", "sports", "anime", "where", "fallback"]) {
      const path = `voice/${host}/${line}.mp3`;
      assert.ok(lines.includes("/" + path), path);
      assert.ok(localLines.includes(path), path);
      for (const base of ["public", "python/web"]) {
        assert.ok(statSync(join(root, base, path)).size > 0, `${base}/${path}`);
      }
    }
    for (const shape of ["rest", "blink", "smile", "aa", "oh", "ee"]) {
      const path = `faces/${host}/${shape}.jpg`;
      assert.ok(faces.includes("/" + path), path);
      assert.ok(localPage.includes(`data-shape="${shape}"`), shape);
      for (const base of ["public", "python/web"]) {
        assert.ok(statSync(join(root, base, path)).size > 0, `${base}/${path}`);
      }
    }
  });
}
