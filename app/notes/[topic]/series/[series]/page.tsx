import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NoteRows } from "@/components/NoteList";
import { getNotes, getNoteTopic, noteSeriesPages } from "@/lib/notes";

type Params = Promise<{ topic: string; series: string }>;

export function generateStaticParams() {
  return noteSeriesPages.map(({ topic, slug }) => ({ topic, series: slug }));
}

async function getSeriesPage(params: Params) {
  const { topic, series } = await params;
  return noteSeriesPages.find((page) => page.topic === topic && page.slug === series);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return { title: (await getSeriesPage(params))?.title ?? "스터디 노트" };
}

export default async function SeriesPage({ params }: { params: Params }) {
  const page = await getSeriesPage(params);
  if (!page) notFound();

  const topic = getNoteTopic(page.topic);
  const notes = getNotes(page.topic).filter((note) => note.series === page.title);
  if (!topic || notes.length === 0) notFound();

  return (
    <>
      <Link href={`/notes/${topic.slug}`} className="back">← {topic.name}</Link>
      <h2 className="page-title">{page.title}</h2>
      <p className="page-lead">노트 {notes.length}편</p>
      <NoteRows notes={notes} />
    </>
  );
}
