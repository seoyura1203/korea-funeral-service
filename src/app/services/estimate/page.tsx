import type { Metadata } from "next";

import PageHeader from "@/components/layout/PageHeader";
import EstimateWizard from "@/components/estimate/EstimateWizard";

import { buildMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.estimate);

export default function EstimatePage() {
  return (
    <>
      <PageHeader
        eyebrow="SERVICE"
        title="셀프 견적 내보기"
        description="고르시는 항목마다 예상 금액이 투명하게 더해지고 빠집니다. 1분이면 충분해요."
        breadcrumbs={[
          { title: "장례상품", href: "/services/estimate" },
          { title: "셀프 견적" },
        ]}
      />

      <section className="section-padding">
        <div className="container">
          <div className="mx-auto max-w-2xl">
            {/* 어떤 선택에 따라 금액이 달라지는지 설명 (아래 질문 6개와 같은 내용) */}
            <div className="mb-8 space-y-2 rounded-xl bg-secondary/50 p-5 text-sm leading-relaxed text-foreground/85 md:p-6">
              <p>
                셀프 견적은 질문 6개로 예상 금액을 계산합니다. 화장·매장 중 장법,
                조문객 규모, 회사나 종교단체의 접객도우미 지원 여부, 접대용
                일회용품 추가, 시외 이동 여부, 장지 형태(자연장·봉안당 등)에 따라
                금액이 더해지거나 빠집니다.
              </p>
              <p>
                장례식장 사용료와 식대는 이 견적에 들어가지 않으며, 상주께서
                장례식장에 따로 내십니다.
              </p>
              <p>
                고급 수의·관·함이나 차량 추가처럼 견적에 없는 선택은 상담할 때
                정하기 전에 금액을 먼저 안내합니다.
              </p>
            </div>
            <EstimateWizard />
            <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
              위 견적은 입력하신 내용을 바탕으로 계산된 예상 금액(가견적)이며,
              지역·장례식장 사정에 따라 달라질 수 있습니다. 정확한 견적은
              상담을 통해 확정해 드립니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
