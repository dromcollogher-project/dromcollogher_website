import { readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const STORIES_DIR = path.join(process.cwd(), "src", "content", "stories");

const files = readdirSync(STORIES_DIR).filter((f) => f.endsWith(".mdx")).sort();

for (const file of files) {
  const slug = file.replace(/\.mdx$/, "");
  const { data, content } = matter(readFileSync(path.join(STORIES_DIR, file), "utf8"));

  const frontmatter = [
    `title: ${JSON.stringify(data.title ?? "")}`,
    `date: ${JSON.stringify(data.date ?? "")}`,
    `category: ${JSON.stringify(data.category ?? "")}`,
    ...(data.coverImage ? [`coverImage: ${JSON.stringify(data.coverImage)}`] : []),
    `excerpt: ${JSON.stringify(data.excerpt ?? "")}`,
  ].join("\n");

  const target = path.join(STORIES_DIR, `${slug}.mdoc`);
  writeFileSync(target, `---\n${frontmatter}\n---\n${content.trim()}\n`, "utf8");
  rmSync(path.join(STORIES_DIR, file));
  console.log(`migrated ${slug}.mdx -> ${slug}.mdoc`);
}

console.log(`done: ${files.length} stories migrated`);
