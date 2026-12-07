import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote } from "@/lib/content";
import { getAllNotes, getNoteTopic, getNotes, noteSeriesPages } from "@/lib/notes";
import Tags from "@/components/Tags";
import Mermaid from "@/components/Mermaid";
import { enhanceDesignHtml } from "@/lib/design";

type Params = Promise<{ topic: string; slug: string }>;

export function generateStaticParams() {
  return getAllNotes().map((n) => ({ topic: n.topic, slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { topic, slug } = await params;
  const n = getNote(topic, slug);
  return { title: n?.meta.title ?? "스터디 노트", description: n?.meta.summary };
}

export default async function NotePage({ params }: { params: Params }) {
  const { topic, slug } = await params;
  const t = getNoteTopic(topic);
  const n = t && getNote(topic, slug);
  if (!t || !n) notFound();

  const seriesPages = noteSeriesPages.filter((page) => page.topic === topic);
  const seriesPage = seriesPages.find((page) => page.title === n.meta.series);
  const list = getNotes(topic).filter((note) => (
    seriesPage
      ? note.series === seriesPage.title
      : !seriesPages.some((page) => page.title === note.series)
  ));
  const i = list.findIndex((x) => x.slug === slug);
  const prev = list[i - 1];
  const next = list[i + 1];

  return (
    <article>
      <Link href={seriesPage ? `/notes/${t.slug}/series/${seriesPage.slug}` : `/notes/${t.slug}`} className="back">
        ← {seriesPage?.title ?? t.name}
      </Link>
      <header className="article-head">
        {n.meta.series && <div className="note-kicker">{n.meta.series}</div>}
        <h1>{n.meta.title}</h1>
        <div className="meta">
          <time>{n.meta.date.replaceAll("-", ".")}</time>
          <Tags items={n.meta.tags} />
        </div>
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: enhanceDesignHtml(n.html) }} />
      <Mermaid />
      {(prev || next) && (
        <nav className="note-pager">
          {prev && (
            <Link href={`/notes/${topic}/${prev.slug}`}>
              <small>← 이전</small>
              <span>{prev.title}</span>
            </Link>
          )}
          {next && (
            <Link href={`/notes/${topic}/${next.slug}`} className="next">
              <small>다음 →</small>
              <span>{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
