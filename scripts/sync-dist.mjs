import { cpSync, mkdirSync } from "node:fs";

const files = [
  "index.html",
  "css/style.css",
  "js/app.js",
  "js/input-routing.js",
  "js/words.js",
  "js/expo-leads.js"
];

files.forEach((file) => {
  const targetDirectory = `dist/${file.split("/").slice(0, -1).join("/")}`;
  mkdirSync(targetDirectory, { recursive: true });
  cpSync(file, `dist/${file}`);
});

console.log(`Synced ${files.length} static files to dist.`);
