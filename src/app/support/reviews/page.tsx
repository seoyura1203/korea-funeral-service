import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SHOW_REVIEWS } from "@/lib/site-config";

import PageHeader from "@/components/layout/PageHeader";
import { getAllReviews } from "@/lib/queries";
import ReviewsGrid from "./ReviewsGrid";

export const metadata: Metadata = {
  title: "고객후기",
  description: "한국장례상조와 함께한 유가족분들의 실제 후기입니다.",
};

export const revalidate = 0;

export default async function ReviewsPage() {
  if (!SHOW_REVIEWS) notFound();
  const reviews = await getAllReviews();

  return (
    <>
      <PageHeader
        eyebrow="SUPPORT"
        title="고객후기"
        description="한국장례상조와 함께하신 고객들의 진솔한 이야기입니다."
        breadcrumbs={[{ title: "고객후기" }]}
      />

      <section className="section-padding">
        <div className="container">
          <ReviewsGrid reviews={reviews} />
        </div>
      </section>
    </>
  );
}
