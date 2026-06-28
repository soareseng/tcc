import type { Metadata } from "next";

import { ReviewSession } from "@/features/review/components/review-session";

export const metadata: Metadata = {
  title: "Revisar — LexiFlow",
};

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ReviewSession deckId={Number(id)} />;
}
