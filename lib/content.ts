import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js";
import { fromObsidian } from "./obsidian";
import { getAllNotes, getNoteSource } from "./notes";

const root = path.join(process.cwd(), "content");

// 코드 블록 문법 색상. 언어를 모르거나 mermaid면 그대로 둔다(mermaid는 Mermaid.tsx가 처리).
const marked = new Marked(
  markedHighlight({
    langPrefix: "hljs language-",
    highlight(code, lang) {
      if (lang === "mermaid" || !hljs.getLanguage(lang)) return code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      return hljs.highlight(code, { language: lang }).value;
    },
  }),
);

function toDate(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v ?? "");
}

import { categories } from "./categories";

export { categories };

function toCategorySlug(v: unknown): string | undefined {
  const key = String(v ?? "").toLowerCase().replace(/[\s-]/g, "");
  return categories.find((c) => c.slug === key)?.slug;
}

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  cover?: string;
  category?: string; // categories의 slug
};

export type ProjectMeta = {
  slug: string;
  title: string;
  period: string;
  type: string;
  summary: string;
  tech: string[];
  github?: string;
  link?: string;
  plan?: string; // 기획서 주소
  apiDocs?: string; // API 명세서 주소 (예: /projects/palette-api-docs.html)
  demo?: string; // 시연영상 주소 (예: /projects/palette-demo.mp4)
  order: number;
};

function toPostMeta(slug: string, data: Record<string, any>, content: string): PostMeta {
  return {
    slug,
    title: data.title,
    date: toDate(data.date),
    tags: data.tags ?? [],
    summary: data.summary ?? "",
    cover: data.cover,
    category: toCategorySlug(data.category),
  };
}

function readDir(dir: string) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), "utf8");
      const { data, content } = matter(raw);
      return { slug: f.replace(/\.md$/, ""), data, content };
    });
}

function readPublishedProjects() {
  return readDir("projects").filter((p) => !p.data.draft);
}

// [[위키링크]] 대상 찾기: 글, 프로젝트, 스터디 노트 순서 (slug 또는 제목)
function resolveLink(target: string): string | undefined {
  const key = target.toLowerCase();
  const post = readDir("posts").find(
    (p) => !p.data.draft && (p.slug.toLowerCase() === key || String(p.data.title ?? "").toLowerCase() === key),
  );
  if (post) return `/blog/${post.slug}`;
  const project = readPublishedProjects().find(
    (p) => p.slug.toLowerCase() === key || String(p.data.title ?? "").toLowerCase() === key,
  );
  if (project) return `/projects/${project.slug}`;
  const note = getAllNotes().find((n) => n.slug.toLowerCase() === key || n.title.toLowerCase() === key);
  if (note) return `/notes/${note.topic}/${note.slug}`;
  return undefined;
}

function render(content: string) {
  return marked.parse(fromObsidian(content, resolveLink)) as string;
}

export function getPosts(): PostMeta[] {
  return readDir("posts")
    .filter((p) => !p.data.draft)
    .map((p) => toPostMeta(p.slug, p.data, p.content))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string) {
  const p = readDir("posts").find((x) => x.slug === slug);
  if (!p || p.data.draft) return null;
  return {
    meta: toPostMeta(slug, p.data, p.content),
    html: render(p.content),
  };
}

export function getTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of getPosts()) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ko"));
}

export function getCategoryCounts() {
  const posts = getPosts();
  return categories.map((c) => ({ ...c, count: posts.filter((p) => p.category === c.slug).length }));
}

export function getProjects(): ProjectMeta[] {
  return readPublishedProjects()
    .map((p) => ({ slug: p.slug, ...(p.data as Omit<ProjectMeta, "slug">) }))
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string) {
  const p = readPublishedProjects().find((x) => x.slug === slug);
  if (!p) return null;
  return {
    meta: { slug, ...(p.data as Omit<ProjectMeta, "slug">) },
    html: render(p.content),
  };
}

// 프로젝트 기획서: content/plans/{프로젝트 slug}.md
export function getPlan(slug: string) {
  const p = readDir("plans").find((x) => x.slug === slug);
  if (!p) return null;
  return { title: (p.data.title as string) ?? "기획서", html: render(p.content) };
}

export function getPlanSlugs() {
  return readDir("plans").map((p) => p.slug);
}

// 프로젝트 ERD: content/erds/{프로젝트 slug}.md (mermaid 다이어그램)
export function getErd(slug: string) {
  const p = readDir("erds").find((x) => x.slug === slug);
  if (!p) return null;
  return { title: (p.data.title as string) ?? "ERD", html: render(p.content) };
}

export function getErdSlugs() {
  return readDir("erds").map((p) => p.slug);
}

// 스터디 노트 한 편 (목록·순서는 lib/notes.ts)
export function getNote(topic: string, slug: string) {
  const n = getNoteSource(topic, slug);
  if (!n) return null;
  return { meta: n.meta, html: render(n.content) };
}
