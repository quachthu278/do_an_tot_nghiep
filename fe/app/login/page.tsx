import type { Metadata } from "next";
import { LoginPage } from "@/features/auth/login-page";
import messages from "@/messages/vi.json";

export const metadata: Metadata = {
  title: messages.auth.metadataTitle,
  description: messages.auth.metadataDescription,
};

export default function Page() {
  return <LoginPage />;
}
