import type { Metadata } from "next";
import messages from "@/messages/vi.json";
import { MarketPage } from "@/features/portal/market-page";

export const metadata: Metadata = {
  title: messages.market.metadataTitle,
  description: messages.market.metadataDescription,
};

export default function MarketRoute() {
  return <MarketPage />;
}
