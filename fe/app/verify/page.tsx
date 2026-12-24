import type { Metadata } from "next";
import messages from "@/messages/vi.json";
import { VerifyStudentCardPage } from "@/features/verify/verify-student-card-page";

export const metadata: Metadata = {
  title: messages.verify.metadataTitle,
  description: messages.verify.metadataDescription,
};

export default function VerifyRoute() {
  return <VerifyStudentCardPage />;
}
