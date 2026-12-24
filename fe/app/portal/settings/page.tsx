import type { Metadata } from "next";
import messages from "@/messages/vi.json";
import { AccountSettingsPage } from "@/features/settings/account-settings-page";

export const metadata: Metadata = {
  title: messages.accountSettings.metadataTitle,
  description: messages.accountSettings.metadataDescription,
};

export default function AccountSettingsRoute() {
  return <AccountSettingsPage />;
}
