import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PortalShell } from "@/components/shell/portal-shell";
import messages from "@/messages/vi.json";

export const metadata: Metadata = {
  title: messages.portal.metadataTitle,
  description: messages.portal.metadataDescription,
};

export default function PortalLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <PortalShell>{children}</PortalShell>;
}
