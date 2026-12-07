import type { Metadata } from "next";

import PageHeader from "@/components/layout/PageHeader";
import ProductPlanDetail from "@/components/products/ProductPlanDetail";
import { buildMetadata, PRODUCT_SEO } from "@/lib/seo";
import { productJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata(PRODUCT_SEO.general);

export default function GeneralProductPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd("general")) }}
      />
      <PageHeader
        eyebrow="SERVICE"
        title="일반장 250만원"
        description="빈소를 포함한 표준 3일장으로 진행하는 기본 상품입니다."
        breadcrumbs={[
          { title: "장례상품", href: "/services/products/general" },
          { title: "일반장" },
        ]}
      />
      <ProductPlanDetail planId="general" />
    </>
  );
}
