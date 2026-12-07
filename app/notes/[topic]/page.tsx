import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNoteTopic, getNoteTopicCounts, getNotes, noteSeriesPages } from "@/lib/notes";
import NoteList from "@/components/NoteList";

export function generateStaticParams() {
  return getNoteTopicCounts().map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  return { title: getNoteTopic((await params).topic)?.name ?? "스터디 노트" };
}

export default async function NoteTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const topic = getNoteTopic((await params).topic);
  const notes = topic ? getNotes(topic.slug) : [];
  if (!topic || notes.length === 0) notFound();

  const series = noteSeriesPages
    .filter((page) => page.topic === topic.slug)
    .map((page) => ({ ...page, count: notes.filter((note) => note.series === page.title).length }))
    .filter((page) => page.count > 0);
  const individualNotes = notes.filter((note) => !series.some((page) => page.title === note.series));

  return (
    <>
      <Link href="/notes" className="back">
        ← 스터디 노트
      </Link>
      <h2 className="page-title">{topic.name}</h2>
      <p className="page-lead">노트 {notes.length}편</p>
      {individualNotes.length > 0 && <NoteList notes={individualNotes} />}
      {series.length > 0 && (
        <section className="note-series-index">
          <h3 className="note-series">시리즈</h3>
          <ul className="note-rows" role="list">
            {series.map((page) => (
              <li key={page.slug}>
                <Link href={`/notes/${topic.slug}/series/${page.slug}`} className="note">
                  <span className="note-title">{page.title} <span className="note-count">{page.count}편</span></span>
                  <span className="note-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
