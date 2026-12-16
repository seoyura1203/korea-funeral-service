import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

import ItemImagePlaceholder from "@/components/products/ItemImagePlaceholder";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatPrice,
  productCategoriesByPlan,
  productPlans,
  type ProductPlanId,
} from "@/lib/products-data";
import type { Faq } from "@/lib/faq-data";
import { PRODUCT_SEO } from "@/lib/seo";
import { faqJsonLd } from "@/lib/structured-data";

export default function ProductPlanDetail({
  planId,
}: {
  planId: ProductPlanId;
}) {
  const plan = productPlans.find((p) => p.id === planId);
  const productCategories = productCategoriesByPlan[planId];
  if (!plan) return null;

  const seo = PRODUCT_SEO[planId];
  const isMubinso = planId === "mubinso";
  const label = `${seo.name} ${Math.round(plan.price / 10000)}만원`;
  const priceLabel = `${Math.round(plan.price / 10000)}만원`;

  // 포함: 이 페이지 '포함 품목'을 그대로 옮깁니다. (장례식장 사용 항목은 별도 비용이라 제외)
  const included = productCategories
    .filter((c) => !c.title.startsWith("장례식장 사용"))
    .flatMap((c) => c.items.map((it) => (it.desc ? `${it.name} (${it.desc})` : it.name)));

  // 따로 드는 비용·고르시면 추가: 기존 '안내 사항' 문장 안에서만 옮겨 적었습니다.
  const costColumns = [
    { title: `${priceLabel}에 포함`, items: included },
    {
      title: "따로 드는 비용 (상주 부담)",
      items: [
        isMubinso
          ? "장례식장 사용료 평균 50~60만원 (안치실 · 입관실 · 폐기물 처리)"
          : "장례식장 이용 비용",
        "화장장 · 장지 이용료",
        "자택에서 모실 때 이송비 · 검안 비용",
      ],
    },
    {
      title: "고르시면 추가",
      items: [
        "고급 수의 · 고급 관 · 고급 함",
        "차량 추가",
        "종교별 의식",
        ...(isMubinso ? [] : ["매장"]),
        "3일 넘게 진행할 때 (3일장 기준)",
      ],
    },
  ];

  const faqs: Faq[] = [
    {
      q: `${priceLabel}에 장례식장 비용도 들어 있나요?`,
      a: isMubinso
        ? "아니요. 장례식장 사용료(안치실 · 입관실 · 폐기물 처리)는 상주께서 장례식장에 따로 내시며, 평균 50~60만원입니다."
        : "아니요. 장례식장 이용 비용은 상주 부담으로, 장례식장에 따로 내십니다.",
    },
    {
      q: "미리 가입해야 하나요?",
      a: "아니요. 후불제라 가입비나 월 납입금이 없습니다. 장례가 생겼을 때 연락 주시면 되고, 비용은 발인 전에 정산합니다.",
    },
    {
      q: "원하는 장례식장에서 진행할 수 있나요?",
      a: isMubinso
        ? "네. 창원 어느 장례식장이든 정하신 곳으로 장례지도사가 갑니다. 무빈소장은 빈소를 차리지 않고 안치실과 입관실을 이용합니다."
        : "네. 창원 어느 장례식장이든 정하신 곳으로 장례지도사가 갑니다.",
    },
    {
      q: "집에서 돌아가셨으면 어떻게 하나요?",
      a: "먼저 112에 신고해 사망 확인과 검안 안내를 받으시고 저희에게 연락 주세요. 자택에서 이송할 경우 이송비와 검안 비용은 따로 듭니다.",
    },
  ];

  return (
    <>
      {/* 상품 가격 카드 */}
      <section className="pb-10 pt-6 md:pb-12 md:pt-8">
        <div className="container">
          <Card className="mx-auto max-w-xl">
            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <Badge variant="secondary" className="mt-2 w-fit text-[14px]">
                화장전용
              </Badge>
              {plan.tagline && <CardDescription>{plan.tagline}</CardDescription>}
              <p className="pt-3 font-serif text-3xl font-bold text-primary">
                {formatPrice(plan.price)}
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5 text-sm">
                {plan.points.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="/contact">상담 신청하기</Link>
              </Button>
            </CardFooter>
          </Card>

          <p className="mx-auto mt-6 max-w-xl text-center text-sm text-muted-foreground">
            * 표시된 금액은 기본 구성 기준이며, 지역·장례식장 사정에 따라
            달라질 수 있습니다. 정확한 견적은 상담을 통해 안내해 드립니다.
          </p>
        </div>
      </section>

      {/* 포함 품목 (카테고리별) */}
      <section className="section-padding pt-0">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">
              {plan.name} 포함 품목
            </h2>
            <p className="mt-3 text-muted-foreground">
              아래 품목으로 구성되며, 필요에 따라 상담을 통해 품목을 더하거나
              뺄 수 있습니다.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl space-y-12">
            {productCategories.map((category) => (
              <div key={category.title}>
                <h3 className="border-b border-border pb-3 font-serif text-lg font-bold">
                  {category.title}
                </h3>
                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="overflow-hidden rounded-xl border border-border bg-card"
                    >
                      {item.image ? (
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-xl border-b border-border bg-muted">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="(min-width: 768px) 25vw, 50vw"
                          />
                        </div>
                      ) : (
                        <ItemImagePlaceholder label={item.name} />
                      )}
                      <div className="p-3">
                        <p className="text-sm font-semibold text-foreground">
                          {item.name}
                        </p>
                        {item.desc && (
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            {item.desc}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {planId !== "mubinso" && (
            <div className="mx-auto mt-12 max-w-2xl rounded-xl bg-secondary/50 p-6 text-center text-sm text-muted-foreground md:p-8">
              사용하지 않은 품목의 비용은 상담을 통해 조정해 드리며, 추가·변경이
              필요한 항목은 담당 상담사가 사전에 정확히 안내해 드립니다.
            </div>
          )}
        </div>
      </section>

      {/* 포함된 것과 따로 드는 비용 (기존 '안내 사항' 문장과 포함 품목을 표로 정리) */}
      <section className="pb-12 pt-0 md:pb-16">
        <div className="container">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-serif text-xl font-bold md:text-2xl">
              {label}에 포함된 것과 따로 드는 비용
            </h2>
            <table className="mt-5 w-full border-collapse text-left text-sm leading-relaxed">
              <thead className="hidden md:table-header-group">
                <tr>
                  {costColumns.map((c) => (
                    <th
                      key={c.title}
                      scope="col"
                      className="border border-border bg-secondary/50 px-4 py-3 font-bold"
                    >
                      {c.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="block md:table-row">
                  {costColumns.map((c) => (
                    <td
                      key={c.title}
                      className="mb-3 block rounded-xl border border-border bg-card px-4 py-4 align-top md:mb-0 md:table-cell md:w-1/3 md:rounded-none"
                    >
                      <p className="mb-2 font-bold md:hidden">{c.title}</p>
                      <ul className="space-y-1.5 text-muted-foreground">
                        {c.items.map((it) => (
                          <li key={it} className="flex gap-2">
                            <span aria-hidden="true">·</span>
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
            <p className="mt-4 text-sm font-semibold text-foreground">
              금액이 달라지는 항목은 정하기 전에 먼저 안내합니다. 장례 비용은 발인 전에 정산합니다.
            </p>
            {planId !== "mubinso" && (
              <p className="mt-1 text-sm text-muted-foreground">
                고인 전용 리무진은 1차 장지(화장 시: 화장장, 매장 시: 매장지)까지입니다.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 자주 묻는 질문 (글은 HTML 에 들어 있고, 눌러서 펼쳐 봅니다) */}
      <section className="pb-16 pt-0 md:pb-20">
        <div className="container">
          <div className="mx-auto max-w-5xl">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
            />
            <h2 className="font-serif text-xl font-bold md:text-2xl">
              {seo.name} 자주 묻는 질문
            </h2>
            <div className="mt-5 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="rounded-xl border border-border bg-card px-5 py-4">
                  <summary className="cursor-pointer font-bold">{f.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
