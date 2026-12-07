import type { Metadata } from "next";

import PageHeader from "@/components/layout/PageHeader";
import ProductPlanDetail from "@/components/products/ProductPlanDetail";
import { buildMetadata, PRODUCT_SEO } from "@/lib/seo";
import { productJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata(PRODUCT_SEO.vip);

export default function VipProductPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd("vip")) }}
      />
      <PageHeader
        eyebrow="SERVICE"
        title="VIP 장례 450만원"
        description="최고급 품목과 넉넉한 인력 지원으로 격식을 갖춰 모시는 프리미엄 상품입니다."
        breadcrumbs={[
          { title: "장례상품", href: "/services/products/vip" },
          { title: "VIP" },
        ]}
      />
      <ProductPlanDetail planId="vip" />
    </>
  );
}
