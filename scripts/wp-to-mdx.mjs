#!/usr/bin/env node

/*
 * wp-to-mdx.mjs — convert a WordPress WXR XML export into MDX story files.
 *
 * Usage:
 *   node scripts/wp-to-mdx.mjs <export.xml> [--out src/content/stories] [--limit N]
 *
 * Example:
 *   node scripts/wp-to-mdx.mjs wordpress-export.xml
 *   node scripts/wp-to-mdx.mjs wordpress-export.xml --out src/content/stories --limit 25
 *
 * What it does:
 *   - Reads the WXR XML file (the "Export" file from Tools → Export in WordPress).
 *   - Keeps published `post` items only (pages, attachments, etc. are skipped).
 *   - Extracts the title, publication date, categories and excerpt.
 *   - Replaces every image (img, figure, wp:image block) with the text `[Image Placeholder]`.
 *   - Converts the post body HTML to Markdown with turndown.
 *   - Writes one `<slug>.mdx` file per post into the output directory with YAML frontmatter:
 *       title, date (ISO yyyy-mm-dd), category, excerpt. No coverImage is emitted.
 *
 * Notes:
 *   - Parsing is regex-based and intentionally forgiving; it is not a full XML parser.
 *   - Existing files with the same slug are overwritten.
 *   - Install the dependency once with: npm install -D turndown
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import TurndownService from "turndown";

const args = process.argv.slice(2);
const input = args.find((arg) => !arg.startsWith("--"));

if (!input) {
  console.error("Usage: node scripts/wp-to-mdx.mjs <export.xml> [--out src/content/stories] [--limit N]");
  process.exit(1);
}

const outFlagIndex = args.indexOf("--out");
const outDir = path.resolve(outFlagIndex !== -1 ? args[outFlagIndex + 1] : "src/content/stories");
const limitFlagIndex = args.indexOf("--limit");
const limit = limitFlagIndex !== -1 ? Number.parseInt(args[limitFlagIndex + 1], 10) : Number.POSITIVE_INFINITY;

const turndown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });

const decodeEntities = (value) =>
  value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));

const stripTags = (value) => decodeEntities(value.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();

const IMAGE_PLACEHOLDER = "[Image Placeholder]";

const replaceImages = (html) =>
  html
    .replace(/<!--\s*wp:image\b[\s\S]*?<!--\s*\/wp:image\s*-->/g, IMAGE_PLACEHOLDER)
    .replace(/<!--\s*wp:image\b[\s\S]*?\/-->/g, IMAGE_PLACEHOLDER)
    .replace(/<figure\b[\s\S]*?<\/figure>/gi, IMAGE_PLACEHOLDER)
    .replace(/<img\b[^>]*>/gi, IMAGE_PLACEHOLDER)
    .replace(/<p\b[^>]*>\s*(?:&nbsp;|&#160;|\u00a0)?\s*<\/p>/gi, "");

const unwrapCdata = (value) => {
  const match = value.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return (match ? match[1] : value).trim();
};

const pick = (block, tag) => {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return match ? unwrapCdata(match[1]) : "";
};

const pickAll = (block, tag) => {
  const pattern = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "g");
  return [...block.matchAll(pattern)].map((match) => unwrapCdata(match[1]));
};

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "untitled";

const toIsoDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? new Date().toISOString().slice(0, 10) : date.toISOString().slice(0, 10);
};

const toFrontmatterValue = (value) => JSON.stringify(value);

const xml = await readFile(input, "utf8");
const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => match[1]);

await mkdir(outDir, { recursive: true });

const usedSlugs = new Map();
let written = 0;

for (const item of items) {
  if (written >= limit) break;

  const postType = pick(item, "wp:post_type");
  const status = pick(item, "wp:status");
  if (postType && postType !== "post") continue;
  if (status && status !== "publish") continue;

  const title = stripTags(pick(item, "title")) || "Untitled";
  const date = toIsoDate(pick(item, "pubDate"));
  const categories = pickAll(item, "category").map(stripTags).filter(Boolean);
  const category = categories[0] ?? "Community";
  const bodyHtml = replaceImages(pick(item, "content:encoded"));
  const body = turndown.turndown(bodyHtml).replace(/\\\[Image Placeholder\\\]/g, IMAGE_PLACEHOLDER);
  const excerpt =
    stripTags(pick(item, "excerpt:encoded")) || stripTags(pick(item, "description")) || stripTags(bodyHtml).slice(0, 200);

  const baseSlug = slugify(title);
  const seen = usedSlugs.get(baseSlug) ?? 0;
  usedSlugs.set(baseSlug, seen + 1);
  const slug = seen === 0 ? baseSlug : `${baseSlug}-${seen + 1}`;

  const frontmatter = [
    "---",
    `title: ${toFrontmatterValue(title)}`,
    `date: ${toFrontmatterValue(date)}`,
    `category: ${toFrontmatterValue(category)}`,
    `excerpt: ${toFrontmatterValue(excerpt)}`,
    ...(categories.length > 1 ? [`categories: ${JSON.stringify(categories)}`] : []),
    "---",
    "",
  ].join("\n");

  await writeFile(path.join(outDir, `${slug}.mdx`), `${frontmatter}${body.trim()}\n`, "utf8");
  written += 1;
  console.log(`wrote ${slug}.mdx`);
}

console.log(`Done. ${written} file(s) written to ${outDir}`);