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
        description="갑작스러운 임종으로 무엇부터 해야 할지 막막한 가족과, 장례를 미리 알아보는 분들을 위해 장례 절차·비용·행정 정보를 정리했습니다. 법과 제도, 요금은 정부24, e하늘 장사정보시스템, 국가법령정보센터 같은 공식 자료로 확인해 쓰고, 글마다 출처를 함께 적습니다. 창원에서 장례를 직접 진행하는 한국장례상조가 현장에서 자주 받는 질문을 중심으로 계속 보강합니다."
        breadcrumbs={[{ title: "장례 정보" }]}
      />

      <section className="section-padding pt-8 md:pt-10">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <GuideList items={items} categories={GUIDE_CATEGORIES} />
          </div>
        </div>
      </section>
    </>
  );
}
