// 스터디 노트: content/notes/{주제 폴더}/{slug}.md
// 폴더가 곧 주제다. Obsidian에서 notes/vue 에 노트를 만들면 사이트의 Vue 메뉴에 들어간다.
// 노트 맨 위에 order(주제 안 순서), series(묶음 제목)를 쓸 수 있다.
import fs from "fs";
import path from "path";
import matter from "gray-matter";

// 사이드바에 보일 주제. 여기 없는 폴더는 사이트에 나오지 않는다
export const noteTopics = [
  { slug: "java", name: "Java", icon: "java" },
  { slug: "spring", name: "Spring", icon: "spring" },
  { slug: "spring-security", name: "Spring Security", icon: "lock" },
  { slug: "database", name: "Database", icon: "database" },
  { slug: "vue", name: "Vue", icon: "frontend" },
  { slug: "devops", name: "Git · Docker", icon: "infra" },
  { slug: "ai", name: "AI", icon: "doc" },
] as const;

// 사이드바 대분류. 주제 이름이 대분류와 같으면 하위 없이 대분류가 바로 링크가 된다
export const noteGroups = [
  { name: "BackEnd", icon: "backend", topics: ["java", "spring", "spring-security"] },
  { name: "Database", icon: "database", topics: ["database"] },
  { name: "FrontEnd", icon: "frontend", topics: ["vue"] },
  { name: "CI/CD", icon: "infra", topics: ["devops"] },
  { name: "AI", icon: "doc", topics: ["ai"] },
];

export type NoteTopic = (typeof noteTopics)[number];

export const noteSeriesPages = [
  { topic: "spring", slug: "jpa-practice", title: "Spring Boot + JPA 실전 (김영한)" },
  { topic: "vue", slug: "getting-started", title: "Vue 3 시작하기" },
  { topic: "vue", slug: "fundamentals", title: "Vue 3 기본 문법" },
  { topic: "vue", slug: "components", title: "Vue 3 컴포넌트" },
  { topic: "vue", slug: "practice", title: "실습" },
] as const;

export type NoteMeta = {
  topic: string;
  slug: string;
  title: string;
  date: string;
  order: number;
  series?: string;
  tags: string[];
  summary: string;
};

const root = path.join(process.cwd(), "content", "notes");

function toDate(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v ?? "");
}

function readTopic(topic: string) {
  const dir = path.join(root, topic);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      const meta: NoteMeta = {
        topic,
        slug: f.replace(/\.md$/, ""),
        title: data.title ?? f.replace(/\.md$/, ""),
        date: toDate(data.date),
        order: Number(data.order ?? 999),
        series: data.series || undefined,
        tags: data.tags ?? [],
        summary: data.summary ?? "",
      };
      return { meta, content, draft: !!data.draft };
    })
    .filter((n) => !n.draft)
    .sort((a, b) => a.meta.order - b.meta.order || a.meta.date.localeCompare(b.meta.date) || a.meta.title.localeCompare(b.meta.title, "ko"));
}

export function getNoteTopic(slug: string): NoteTopic | undefined {
  return noteTopics.find((t) => t.slug === slug);
}

export function getNotes(topic: string): NoteMeta[] {
  return readTopic(topic).map((n) => n.meta);
}

export function getAllNotes(): NoteMeta[] {
  return noteTopics.flatMap((t) => getNotes(t.slug));
}

// 글이 하나라도 있는 주제만
export function getNoteTopicCounts() {
  return noteTopics.map((t) => ({ ...t, count: getNotes(t.slug).length })).filter((t) => t.count > 0);
}

export function getNoteGroups() {
  const topics = getNoteTopicCounts();
  return noteGroups
    .map((g) => {
      const items = topics.filter((t) => g.topics.includes(t.slug));
      return { name: g.name, icon: g.icon, count: items.reduce((sum, t) => sum + t.count, 0), topics: items };
    })
    .filter((g) => g.topics.length > 0);
}

export function getNoteSource(topic: string, slug: string) {
  return readTopic(topic).find((n) => n.meta.slug === slug) ?? null;
}
