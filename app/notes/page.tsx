import type { Metadata } from "next";
import Link from "next/link";
import { getNotes, noteTopics } from "@/lib/notes";

export const metadata: Metadata = { title: "스터디 노트" };

export default function NotesPage() {
  const topics = noteTopics
    .map((topic) => ({ ...topic, notes: getNotes(topic.slug) }))
    .filter((topic) => topic.notes.length > 0);
  const total = topics.reduce((count, topic) => count + topic.notes.length, 0);

  return (
    <>
      <header className="notes-overview">
        <div>
          <h2 className="page-title">스터디 노트</h2>
          <p className="page-lead">강의와 공부를 하며 주제별로 정리한 노트</p>
        </div>
        {total > 0 && <p className="notes-overview-count">{topics.length}개 주제 · {total}편</p>}
      </header>

      {topics.length === 0 ? (
        <p className="muted">아직 노트가 없어요</p>
      ) : (
        <div className="note-topic-grid">
          {topics.map(({ slug, name, notes }) => (
            <section key={slug} className="note-topic-card" data-topic={slug}>
              <header className="note-topic-heading">
                <h3>{name}</h3>
                <span className="note-count">{notes.length}편</span>
              </header>
              <ul className="note-topic-preview" role="list">
                {notes.slice(0, 3).map((note) => (
                  <li key={note.slug}>
                    <Link href={`/notes/${slug}/${note.slug}`}>{note.title}</Link>
                  </li>
                ))}
              </ul>
              <Link href={`/notes/${slug}`} className="note-topic-more" aria-label={`전체 보기 · ${name}`}>
                전체 보기 <span aria-hidden="true">→</span>
              </Link>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
