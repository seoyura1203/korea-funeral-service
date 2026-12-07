import type { Metadata } from "next";

import PageHeader from "@/components/layout/PageHeader";
import ProductPlanDetail from "@/components/products/ProductPlanDetail";
import { buildMetadata, PRODUCT_SEO } from "@/lib/seo";
import { productJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata(PRODUCT_SEO.family);

export default function FamilyProductPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd("family")) }}
      />
      <PageHeader
        eyebrow="SERVICE"
        title="가족장 220만원"
        description="가까운 가족 중심으로 조용하고 정갈하게 모시는 실속형 상품입니다."
        breadcrumbs={[
          { title: "장례상품", href: "/services/products/family" },
          { title: "가족장" },
        ]}
      />
      <ProductPlanDetail planId="family" />
    </>
  );
}
