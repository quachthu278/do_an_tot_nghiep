import type { Metadata } from "next";
import { notFound } from "next/navigation";
import messages from "@/messages/vi.json";
import { FEED_POSTS } from "@/lib/data";
import { PostDetailPage } from "@/features/portal/post-detail-page";

export const instant = false;

export function generateStaticParams() {
  return FEED_POSTS.map((post) => ({ postId: post.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ postId: string }>;
}): Promise<Metadata> {
  const { postId } = await params;
  const detail = FEED_POSTS.find((post) => post.id === postId);

  return {
    title: detail
      ? `${detail.title} | UniNexus`
      : messages.postDetail.metadataTitle,
    description: messages.postDetail.metadataDescription,
  };
}

export default async function PostDetailRoute({
  params,
}: {
  params: Promise<{ postId: string }>;
}) {
  const { postId } = await params;
  const exists = FEED_POSTS.some((post) => post.id === postId);

  if (!exists) {
    notFound();
  }

  return <PostDetailPage postId={postId} />;
}
