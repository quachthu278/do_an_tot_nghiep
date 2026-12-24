import type { Metadata } from "next";
import messages from "@/messages/vi.json";
import { MentorPage } from "@/features/portal/mentor-page";

export const metadata: Metadata = {
  title: messages.mentor.metadataTitle,
  description: messages.mentor.metadataDescription,
};

export default function MentorRoute() {
  return <MentorPage />;
}
