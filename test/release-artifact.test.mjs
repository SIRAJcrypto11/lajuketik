import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const releaseFiles = [
  "index.html",
  "css/style.css",
  "js/app.js",
  "js/input-routing.js",
  "js/words.js",
  "js/expo-leads.js"
];

test("artefak dist memuat modul Expo dan sama dengan sumber statis", () => {
  releaseFiles.forEach((file) => {
    const source = fs.readFileSync(file, "utf8");
    const artifact = fs.readFileSync(`dist/${file}`, "utf8");
    assert.equal(artifact, source, `${file} di dist harus sama dengan sumber`);
  });
});
