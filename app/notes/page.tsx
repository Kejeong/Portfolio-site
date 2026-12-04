import type { Metadata } from "next";
import Link from "next/link";
import { getNoteTopicCounts, getNotes } from "@/lib/notes";
import NoteList from "@/components/NoteList";

export const metadata: Metadata = { title: "스터디 노트" };

export default function NotesPage() {
  const topics = getNoteTopicCounts();
  return (
    <>
      <h2 className="page-title">스터디 노트</h2>
      <p className="page-lead">강의와 공부를 하며 주제별로 정리한 노트</p>
      {topics.map((t) => (
        <section key={t.slug} className="note-topic">
          <h3>
            <Link href={`/notes/${t.slug}`}>{t.name}</Link>
            <small>{t.count}</small>
          </h3>
          <NoteList notes={getNotes(t.slug)} />
        </section>
      ))}
    </>
  );
}
