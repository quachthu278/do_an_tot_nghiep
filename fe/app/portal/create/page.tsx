import type { Metadata } from "next";
import messages from "@/messages/vi.json";
import { CreatePostPage } from "@/features/create/create-post-page";

export const metadata: Metadata = {
  title: messages.create.metadataTitle,
  description: messages.create.metadataDescription,
};

export default function CreateRoute() {
  return <CreatePostPage />;
}
