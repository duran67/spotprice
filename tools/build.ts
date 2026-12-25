import { copyFile } from "node:fs/promises";

await Promise.all(
  ["index.html", "styles.css", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"].map((file) =>
    copyFile(new URL(`../${file}`, import.meta.url), new URL(`../dist/${file}`, import.meta.url)),
  ),
);
