// Puts your questions into the app and prepares every build target.
// Usage (needs Node.js 18+):   node tools/bake.mjs
// Reads  www/index.html            (the app)
//        content/content.json      (your exported pack; optional. Locked packs are fine)
// Writes android/app/src/main/assets/index.html   (Android app)
//        site/index.html, site/content.json, ...   (iPhone/web app + update link)
import fs from "fs";
import path from "path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const p = (...a) => path.join(root, ...a);

let html = fs.readFileSync(p("www/index.html"), "utf8");
const contentFile = p("content/content.json");
let content = null;
if (fs.existsSync(contentFile)) {
  content = fs.readFileSync(contentFile, "utf8").replace(/^﻿/, "");
  try { JSON.parse(content); } catch (e) { console.error("content/content.json is not valid JSON: " + e.message); process.exit(1); }
  const safe = JSON.stringify(JSON.parse(content)).replace(/<\//g, "<\\/");
  const re = /(<script id="seed" type="application\/json">)[\s\S]*?(<\/script>)/;
  if (!re.test(html)) { console.error("Could not find the built-in content block in www/index.html"); process.exit(1); }
  html = html.replace(re, (m, a, b) => a + safe + b);
  console.log("Baked content/content.json into the app (" + (safe.length / 1024).toFixed(0) + " KB).");
} else console.log("No content/content.json: the app keeps its current built-in questions.");

fs.mkdirSync(p("android/app/src/main/assets"), { recursive: true });
fs.writeFileSync(p("android/app/src/main/assets/index.html"), html);
// the walkthrough video as a separate file (Android WebView plays this most reliably)
if (fs.existsSync(p("www/tour.mp4"))) fs.copyFileSync(p("www/tour.mp4"), p("android/app/src/main/assets/tour.mp4"));

// web / iPhone version
fs.mkdirSync(p("site/icons"), { recursive: true });
const pwaHead = '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png">';
fs.writeFileSync(p("site/index.html"), html.replace("<!--PWA-->", pwaHead));
for (const f of ["manifest.webmanifest", "sw.js", "privacy.html"]) fs.copyFileSync(p("pwa", f), p("site", f));
for (const f of fs.readdirSync(p("pwa/icons"))) fs.copyFileSync(p("pwa/icons", f), p("site/icons", f));
// cache-busting: a new service-worker version every bake, so phones fetch the new app
const sw = fs.readFileSync(p("site/sw.js"), "utf8").replace(/const VERSION = "[^"]*"/, `const VERSION = "${Date.now()}"`);
fs.writeFileSync(p("site/sw.js"), sw);
if (content) fs.writeFileSync(p("site/content.json"), content);
if (fs.existsSync(p("www/tour.mp4"))) fs.copyFileSync(p("www/tour.mp4"), p("site/tour.mp4"));   // the "automatic question updates" link
fs.writeFileSync(p("site/.nojekyll"), "");
console.log("Ready: android/ (Android app) and site/ (web + iPhone app).");
