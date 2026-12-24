import type { Metadata } from "next";
import messages from "@/messages/vi.json";
import { InboxPage } from "@/features/portal/inbox-page";

export const metadata: Metadata = {
  title: messages.inbox.metadataTitle,
  description: messages.inbox.metadataDescription,
};

export default function MessagesRoute() {
  return <InboxPage initialTab="messages" />;
}
