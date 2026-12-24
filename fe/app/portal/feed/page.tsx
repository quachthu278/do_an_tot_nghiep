import type { Metadata } from "next";
import messages from "@/messages/vi.json";
import { FeedPage } from "@/features/portal/feed-page";

export const metadata: Metadata = {
  title: messages.feed.metadataTitle,
  description: messages.feed.metadataDescription,
};

export default function FeedRoute() {
  return <FeedPage />;
}
