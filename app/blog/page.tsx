import type { Metadata } from "next";
import { getPosts, getTags } from "@/lib/content";
import PostList from "@/components/PostList";
import TagChips from "@/components/TagChips";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <>
      <h2 className="page-title">기록</h2>
      <p className="page-lead">프로젝트를 하며 부딪힌 문제와 해결 과정</p>
      <TagChips tags={getTags().map((t) => t.tag)} />
      <PostList posts={getPosts()} />
    </>
  );
}
