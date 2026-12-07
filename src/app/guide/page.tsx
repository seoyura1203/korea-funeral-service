import type { Metadata } from "next";

import GuideList from "@/components/guide/GuideList";
import PageHeader from "@/components/layout/PageHeader";
import {
  formatGuideDate,
  GUIDE_CATEGORIES,
  getAllGuides,
} from "@/lib/guide";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.guide);

export default function GuideListPage() {
  const items = getAllGuides().map((g) => ({
    slug: g.slug,
    title: g.title,
    description: g.description,
    category: g.category,
    dateLabel: formatGuideDate(g.updated),
  }));

  return (
    <>
      <PageHeader
        eyebrow="GUIDE"
        title="장례 정보"
        description="장례를 준비하는 분들이 자주 찾는 정보를 공식 자료를 바탕으로 정리했습니다."
        breadcrumbs={[{ title: "장례 정보" }]}
      />

      <section className="section-padding pt-8 md:pt-10">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <GuideList items={items} categories={GUIDE_CATEGORIES} />
          </div>
        </div>
      </section>
    </>
  );
}
