import type { Metadata } from "next";
import { notFound } from "next/navigation";
import messages from "@/messages/vi.json";
import { MENTOR_TEAM_DETAIL } from "@/lib/data";
import { MentorDetailPage } from "@/features/portal/mentor-detail-page";

export const instant = false;

export function generateStaticParams() {
  return [{ listingId: MENTOR_TEAM_DETAIL.listingId }];
}

export const metadata: Metadata = {
  title: messages.mentorDetail.metadataTitle,
  description: messages.mentorDetail.metadataDescription,
};

export default async function MentorDetailRoute({
  params,
}: {
  params: Promise<{ listingId: string }>;
}) {
  const { listingId } = await params;

  if (listingId !== MENTOR_TEAM_DETAIL.listingId) {
    notFound();
  }

  return <MentorDetailPage />;
}
