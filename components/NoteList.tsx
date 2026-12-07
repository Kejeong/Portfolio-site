import Link from "next/link";
import type { NoteMeta } from "@/lib/notes";

export function NoteRows({ notes }: { notes: NoteMeta[] }) {
  return (
    <ul className="note-rows" role="list">
      {notes.map((note) => (
        <li key={note.slug}>
          <Link href={`/notes/${note.topic}/${note.slug}`} className="note">
            <span className="note-copy">
              <span className="note-title">{note.title}</span>
              {note.summary && <span className="note-sum">{note.summary}</span>}
            </span>
            <span className="note-arrow" aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function NoteList({ notes }: { notes: NoteMeta[] }) {
  if (notes.length === 0) return <p className="muted">아직 노트가 없어요</p>;

  // 기존 학습 순서를 유지하면서 연속된 시리즈를 한 묶음으로 보여준다.
  const groups: { series?: string; notes: NoteMeta[] }[] = [];
  for (const note of notes) {
    const current = groups[groups.length - 1];
    if (current && current.series === note.series) {
      current.notes.push(note);
    } else {
      groups.push({ series: note.series, notes: [note] });
    }
  }

  return (
    <div className="notes">
      {groups.map((group) => (
        <div key={group.notes[0].slug}>
          {(groups.length > 1 || (group.series && group.notes.length > 1)) && (
            <h3 className="note-series">
              {group.series || "개별 노트"}
              <span className="note-count">{group.notes.length}편</span>
            </h3>
          )}
          <NoteRows notes={group.notes} />
        </div>
      ))}
    </div>
  );
}
