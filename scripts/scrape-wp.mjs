#!/usr/bin/env node

/*
 * scrape-wp.mjs — scrape specific WordPress pages into MDX story files.
 *
 * Usage:
 *   node scripts/scrape-wp.mjs [--out src/content/stories] [--base https://dromcollogher.wordpress.com]
 *
 * What it does:
 *   - Reads the site's `sitemap.xml` to discover every page URL.
 *   - Fetches each page once and indexes its title / first heading.
 *   - Matches the target titles below to the closest page by fuzzy title similarity.
 *   - Extracts the main content area (`.entry-content`, `article`, or `.entry`).
 *   - Removes `script`, `style`, `iframe`, `noscript`, `form`, `nav`, `footer`, `header`.
 *   - Replaces every `img` / `figure` with the text `[Image Placeholder]`.
 *   - Converts the remaining HTML to Markdown with turndown.
 *   - Writes `<slug>.mdx` into the output directory with frontmatter: title, date, category, excerpt.
 *
 * Notes:
 *   - Requires Node 18+ (built-in fetch) and cheerio: npm install -D cheerio
 *   - The WordPress REST API is disabled on this site, so the sitemap is used instead.
 *   - Pages that cannot be matched are reported and skipped.
 */

import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";
import TurndownService from "turndown";

const args = process.argv.slice(2);
const baseFlagIndex = args.indexOf("--base");
const baseUrl = (baseFlagIndex !== -1 ? args[baseFlagIndex + 1] : "https://dromcollogher.wordpress.com").replace(
  /\/+$/,
  "",
);
const outFlagIndex = args.indexOf("--out");
const outDir = path.resolve(outFlagIndex !== -1 ? args[outFlagIndex + 1] : "src/content/stories");

const targets = [
  { title: "Drom B’ford CE Scheme", category: "Policy" },
  { title: "Dromcollogher Broadford CE Scheme Human Resource Management", category: "Policy" },
  { title: "Training", category: "Training" },
  { title: "Meals on Wheels", category: "Care" },
  { title: "Day Care Centre", category: "Care" },
  { title: "Volunteers", category: "Community" },
  { title: "Importance of good nutrition in seniors", category: "Community" },
];

const turndown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });

const normalize = (value) =>
  value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "untitled";

const toIsoDate = (value) => {
  const date = value ? new Date(value) : new Date();
  return Number.isNaN(date.getTime()) ? new Date().toISOString().slice(0, 10) : date.toISOString().slice(0, 10);
};

const distance = (a, b) => {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j += 1) rows[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return rows[a.length][b.length];
};

const similarity = (a, b) => {
  const left = normalize(a);
  const right = normalize(b);
  if (!left || !right) return 0;
  return 1 - distance(left, right) / Math.max(left.length, right.length);
};

const fetchHtml = async (url) => {
  const response = await fetch(url, { headers: { "User-Agent": "wp-to-mdx-scraper" } });
  if (!response.ok) throw new Error(`responded ${response.status}`);
  return response.text();
};

const extractContent = ($) => {
  const root = $(".entry-content").first().length ? $(".entry-content").first() : $("article").first();
  const container = root.length ? root : $("body");

  container.find("script, style, iframe, noscript, form, nav, footer, header").remove();

  const replacement = "[Image Placeholder]";
  container.find("figure").each((_, figure) => {
    $(figure).replaceWith(`<p>${replacement}</p>`);
  });
  container.find("img").each((_, image) => {
    $(image).replaceWith(`<p>${replacement}</p>`);
  });
  container.find("p:empty, div:empty").remove();

  return container.html() ?? "";
};

const toExcerpt = (text) => {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > 150 ? `${clean.slice(0, 147).trimEnd()}...` : clean;
};

const pageTitle = ($) =>
  $("h1.entry-title").first().text().trim() ||
  $("h1").first().text().trim() ||
  $("title").first().text().trim() ||
  "";

const sitemapUrls = async () => {
  const xml = await fetchHtml(`${baseUrl}/sitemap.xml`);
  const home = `${baseUrl}/`;
  return [...new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1].trim()))].filter(
    (url) => url !== home,
  );
};

const slugFromUrl = (url) => url.replace(/\/+$/, "").split("/").pop() ?? url;

await mkdir(outDir, { recursive: true });

const pages = [];
for (const url of await sitemapUrls()) {
  try {
    const html = await fetchHtml(url);
    const $ = cheerio.load(html);
    pages.push({ url, title: pageTitle($), html });
    console.log(`indexed ${url}`);
  } catch (error) {
    console.warn(`skip: ${url} (${error instanceof Error ? error.message : String(error)})`);
  }
}

let written = 0;

for (const target of targets) {
  const ranked = pages
    .map((page) => ({ page, score: Math.max(similarity(target.title, page.title), similarity(target.title, slugFromUrl(page.url))) }))
    .sort((a, b) => b.score - a.score);

  const best = ranked[0];
  if (!best || best.score < 0.5) {
    console.warn(`skip: no page matched "${target.title}" (best ${best ? best.score.toFixed(2) : "n/a"})`);
    continue;
  }

  const $ = cheerio.load(best.page.html);
  const markdown = turndown
    .turndown(extractContent($))
    .replace(/\\\[Image Placeholder\\\]/g, "[Image Placeholder]")
    .replace(/\[Image Placeholder\]\([^)]*\)/g, "[Image Placeholder]")
    .trim();
  const title = best.page.title || target.title;
  const date = toIsoDate();
  const excerpt = toExcerpt(markdown.replace(/\[Image Placeholder\]/g, ""));
  const slug = slugify(slugFromUrl(best.page.url) || title);

  const frontmatter = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `date: ${JSON.stringify(date)}`,
    `category: ${JSON.stringify(target.category)}`,
    `excerpt: ${JSON.stringify(excerpt)}`,
    "---",
    "",
  ].join("\n");

  await writeFile(path.join(outDir, `${slug}.mdx`), `${frontmatter}${markdown}\n`, "utf8");
  written += 1;
  console.log(`wrote ${slug}.mdx (from ${best.page.url}, score ${best.score.toFixed(2)})`);
}

console.log(`Done. ${written} file(s) written to ${outDir}`);