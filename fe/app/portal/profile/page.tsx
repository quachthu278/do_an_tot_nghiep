import type { Metadata } from "next";
import messages from "@/messages/vi.json";
import { ProfilePage } from "@/features/portal/profile-page";

export const metadata: Metadata = {
  title: messages.profile.metadataTitle,
  description: messages.profile.metadataDescription,
};

export default function ProfileRoute() {
  return <ProfilePage />;
}
