import type { Metadata } from "next";

import PageHeader from "@/components/layout/PageHeader";
import ProductPlanDetail from "@/components/products/ProductPlanDetail";
import { buildMetadata, PRODUCT_SEO } from "@/lib/seo";
import { productJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata(PRODUCT_SEO.mubinso);

export default function MubinsoProductPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd("mubinso")) }}
      />
      <PageHeader
        eyebrow="SERVICE"
        title="무빈소장 99만원"
        description="빈소 차림 없이, 가족끼리 모여 고인과의 마지막 순간에 온전히 집중하는 정성 어린 장례 상품"
        breadcrumbs={[
          { title: "장례상품", href: "/services/products/mubinso" },
          { title: "무빈소" },
        ]}
      />
      <ProductPlanDetail planId="mubinso" />
    </>
  );
}
