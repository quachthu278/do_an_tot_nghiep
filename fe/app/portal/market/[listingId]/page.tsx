import type { Metadata } from "next";
import { notFound } from "next/navigation";
import messages from "@/messages/vi.json";
import { MARKET_LISTINGS } from "@/lib/data";
import { MarketListingDetailPage } from "@/features/portal/market-detail-page";

export const instant = false;

export function generateStaticParams() {
  return MARKET_LISTINGS.map((item) => ({ listingId: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ listingId: string }>;
}): Promise<Metadata> {
  const { listingId } = await params;
  const detail = MARKET_LISTINGS.find((item) => item.id === listingId);

  return {
    title: detail ? `${detail.title} | UniNexus` : messages.marketDetail.metadataTitle,
    description: messages.marketDetail.metadataDescription,
  };
}

export default async function MarketDetailRoute({
  params,
}: {
  params: Promise<{ listingId: string }>;
}) {
  const { listingId } = await params;
  const exists = MARKET_LISTINGS.some((item) => item.id === listingId);

  if (!exists) {
    notFound();
  }

  return <MarketListingDetailPage listingId={listingId} />;
}
