import Link from "next/link";
import type { NoteMeta } from "@/lib/notes";

// 스터디 노트 목록: 순서대로, series가 바뀌는 곳에 묶음 제목을 넣는다
export default function NoteList({ notes }: { notes: NoteMeta[] }) {
  if (notes.length === 0) return <p className="muted">아직 노트가 없어요</p>;
  let prev: string | undefined;
  return (
    <div className="notes">
      {notes.map((n) => {
        // 묶음이 끝나고 묶음 없는 노트가 이어지면 "그 외"로 구분한다
        const label = n.series ?? (prev ? "그 외" : undefined);
        const head = label && n.series !== prev ? <h4 className="note-series">{label}</h4> : null;
        prev = n.series;
        return (
          <div key={n.slug}>
            {head}
            <Link href={`/notes/${n.topic}/${n.slug}`} className="note">
              <span className="note-title">{n.title}</span>
              {n.summary && <span className="note-sum">{n.summary}</span>}
            </Link>
          </div>
        );
      })}
    </div>
  );
}
