import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNoteTopic, getNoteTopicCounts, getNotes } from "@/lib/notes";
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
  return (
    <>
      <Link href="/notes" className="back">
        ← 스터디 노트
      </Link>
      <h2 className="page-title">{topic.name}</h2>
      <p className="page-lead">노트 {notes.length}편</p>
      <NoteList notes={notes} />
    </>
  );
}
