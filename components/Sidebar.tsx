"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { profile } from "@/lib/profile";

type Props = {
  categories: { slug: string; name: string; count: number }[];
  noteGroups: {
    name: string;
    icon: string;
    count: number;
    topics: { slug: string; name: string; icon: string; count: number }[];
  }[];
  postCount: number;
  paletteCount: number;
  projectCount: number;
  pdfs: { resume: boolean; portfolio: boolean };
};

const icons = {
  person: (
    <svg viewBox="0 0 16 16"><circle cx="8" cy="5.5" r="2.5" /><path d="M3 13.5c.8-2.5 2.7-3.5 5-3.5s4.2 1 5 3.5" /></svg>
  ),
  folder: <svg viewBox="0 0 16 16"><path d="M2 4.5h4.5l1.5 1.5H14v7H2z" /></svg>,
  case: (
    <svg viewBox="0 0 16 16"><rect x="2.5" y="4.5" width="11" height="8.5" rx="1.5" /><path d="M6 4.5V3h4v1.5" /></svg>
  ),
  doc: <svg viewBox="0 0 16 16"><path d="M3 2.5h7l3 3v8H3z" /><path d="M5.5 8h5M5.5 10.5h5" /></svg>,
  java: (
    <svg viewBox="0 0 16 16"><path d="M3 7h8v3.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" /><path d="M11 8h.8a1.6 1.6 0 0 1 0 3.2H11" /><path d="M5.5 2.5c-.6.8.6 1.4 0 2.5M8 2.5c-.6.8.6 1.4 0 2.5" /></svg>
  ),
  spring: (
    <svg viewBox="0 0 16 16"><path d="M13.5 2.5C6.5 2.5 2.5 5.5 2.5 10.5c0 1.2.4 2.2 1 3 4.2.6 10-1.8 10-11z" /><path d="M3.5 13.5C5 10.5 7.5 8 10.5 6" /></svg>
  ),
  lock: (
    <svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></svg>
  ),
  book: (
    <svg viewBox="0 0 16 16"><path d="M8 4.2C6.8 3.2 5 2.8 2.5 3v9.5c2.5-.2 4.3.2 5.5 1.2 1.2-1 3-1.4 5.5-1.2V3c-2.5-.2-4.3.2-5.5 1.2z" /><path d="M8 4.2v9.5" /></svg>
  ),
  pdf: (
    <svg viewBox="0 0 16 16"><path d="M3.5 1.5h6l3 3v10h-9z" /><path d="M9.5 1.5v3h3" /><path d="M5.5 9h5M5.5 11.5h3" /></svg>
  ),
  database: (
    <svg viewBox="0 0 16 16"><ellipse cx="8" cy="3.8" rx="5" ry="1.8" /><path d="M3 3.8v8.4c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V3.8" /><path d="M3 8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8" /></svg>
  ),
  backend: (
    <svg viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="4.5" rx="1" /><rect x="2.5" y="9" width="11" height="4.5" rx="1" /><path d="M5 4.75h.01M5 11.25h.01" /></svg>
  ),
  frontend: (
    <svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="1.5" /><path d="M2 6h12" /><path d="M6.5 8.5l-1.5 1.5 1.5 1.5M9.5 8.5l1.5 1.5-1.5 1.5" /></svg>
  ),
  infra: <svg viewBox="0 0 16 16"><path d="M4.5 12.5a3 3 0 0 1-.3-6 4 4 0 0 1 7.6-.8 3.4 3.4 0 0 1 .2 6.8z" /></svg>,
  palette: (
    <svg viewBox="0 0 16 16"><path d="M8 2a6 6 0 0 0 0 12c1 0 1.5-.6 1.5-1.3 0-.9-.8-1.2-.8-2 0-.7.6-1.2 1.4-1.2H12a2 2 0 0 0 2-2C14 4.5 11.3 2 8 2z" /><circle cx="5" cy="7" r=".6" /><circle cx="7.5" cy="4.8" r=".6" /><circle cx="10.5" cy="5.3" r=".6" /></svg>
  ),
  monitoring: <svg viewBox="0 0 16 16"><rect x="2" y="2.5" width="12" height="11" rx="1.5" /><path d="M4 10l2.2-2.5 2 1.8L12 5" /></svg>,
};

export default function Sidebar({ categories, noteGroups, postCount, paletteCount, projectCount, pdfs }: Props) {
  const pathname = decodeURI(usePathname());
  // 대분류 펼침 상태. 누른 적 없으면 지금 보는 페이지가 속한 대분류만 펼친다
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const isOpen = (key: string, hasActive: boolean) => toggled[key] ?? hasActive;
  const toggle = (key: string, hasActive: boolean) => setToggled((t) => ({ ...t, [key]: !isOpen(key, hasActive) }));
  const chevron = (open: boolean) => (
    <svg className={`sb-chev${open ? " open" : ""}`} viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
  );

  const item = (href: string, icon: React.ReactNode, label: string, count?: number, active?: boolean, sub?: boolean) => (
    <Link key={href} href={href} className={`sb-link${sub ? " sub" : ""}${active ? " on" : ""}`}>
      {icon}
      <span>{label}</span>
      {count !== undefined && <small>{count}</small>}
    </Link>
  );

  // PDF는 새 탭에서 연다. 파일이 아직 없으면 "준비 중"으로 보여준다
  const pdfItem = (href: string, label: string, ready: boolean) =>
    ready ? (
      <a key={href} href={href} target="_blank" rel="noreferrer" className="sb-link">
        {icons.pdf}
        <span>{label}</span>
        <small>PDF ↗</small>
      </a>
    ) : (
      <span key={href} className="sb-link off" title={`public${href} 파일을 넣으면 열려요`}>
        {icons.pdf}
        <span>{label}</span>
        <small>준비 중</small>
      </span>
    );

  return (
    <aside className="sb">
      <div className="sb-in">
        <div className="lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>

        <div className="me">
          <Link href="/" className="photo">
            <Image src={profile.photo} alt={`${profile.name} 프로필 사진`} width={156} height={156} priority />
          </Link>
          <h1>{profile.name}</h1>
          <div className="role">{profile.role}</div>
          <p>{profile.sideIntro}</p>
          <div className="sns">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>

        <nav className="sb-nav">
          <div className="grp">포트폴리오</div>
          {item("/", icons.person, "소개", undefined, pathname === "/")}
          {/* 잠시 숨김: 이력서·포트폴리오 PDF
          {pdfItem(profile.resumePdf, "이력서", pdfs.resume)}
          {pdfItem(profile.portfolioPdf, "포트폴리오", pdfs.portfolio)}
          */}
          {item("/projects", icons.folder, "프로젝트", projectCount, pathname.startsWith("/projects"))}
          {item("/experience", icons.case, "경력 및 교육", undefined, pathname.startsWith("/experience"))}

          <div className="grp">프로젝트 기록</div>
          {item(
            "/blog",
            icons.doc,
            "전체 글",
            postCount,
            pathname === "/blog" ||
              (pathname.startsWith("/blog/tag/") && pathname !== "/blog/tag/팔레트") ||
              (pathname.startsWith("/blog/") && !pathname.startsWith("/blog/category/") && !pathname.startsWith("/blog/tag/")),
          )}
          {(() => {
            const active = pathname === "/blog/tag/팔레트";
            const subActive = pathname.startsWith("/blog/category/");
            const open = isOpen("palette", active || subActive);
            return [
              <div key="palette" className="sb-row">
                {item("/blog/tag/팔레트", icons.palette, "팔레트", paletteCount, active)}
                <button type="button" className="sb-tg" aria-label="팔레트 하위 분류 펼치기" aria-expanded={open} onClick={() => toggle("palette", active || subActive)}>
                  {chevron(open)}
                </button>
              </div>,
              ...(open
                ? categories.map((c) =>
                    item(`/blog/category/${c.slug}`, icons[c.slug as keyof typeof icons], c.name, c.count, pathname === `/blog/category/${c.slug}`, true),
                  )
                : []),
            ];
          })()}

          <div className="grp">스터디 노트</div>
          {item(
            "/notes",
            icons.book,
            "전체 노트",
            noteGroups.reduce((sum, g) => sum + g.count, 0),
            pathname === "/notes",
          )}
          {noteGroups.map((g) => {
            const icon = icons[g.icon as keyof typeof icons];
            const topicActive = (slug: string) => pathname === `/notes/${slug}` || pathname.startsWith(`/notes/${slug}/`);
            // 주제가 하나뿐이고 이름이 같으면 대분류가 바로 그 주제로 간다
            if (g.topics.length === 1 && g.topics[0].name === g.name) {
              const t = g.topics[0];
              return item(`/notes/${t.slug}`, icon, g.name, t.count, topicActive(t.slug));
            }
            const hasActive = g.topics.some((t) => topicActive(t.slug));
            const open = isOpen(g.name, hasActive);
            return [
              <button key={g.name} type="button" className="sb-link sb-head" aria-expanded={open} onClick={() => toggle(g.name, hasActive)}>
                {icon}
                <span>{g.name}</span>
                <small>{g.count}</small>
                {chevron(open)}
              </button>,
              ...(open
                ? g.topics.map((t) =>
                    item(`/notes/${t.slug}`, icons[t.icon as keyof typeof icons], t.name, t.count, topicActive(t.slug), true),
                  )
                : []),
            ];
          })}
        </nav>
      </div>
    </aside>
  );
}
