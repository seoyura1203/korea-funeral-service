import type { Metadata } from "next";
import Link from "next/link";

import PageHeader from "@/components/layout/PageHeader";

import { buildMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.process);

type Step = {
  title: string;
  desc: string;
  note?: string;
  link?: { href: string; label: string };
};

const steps: Step[] = [
  {
    title: "임종 및 연락",
    desc: "임종 확인 후 저희 상담센터로 연락 주시면, 24시간 전담팀이 즉시 출동하여 이송 및 초기 절차를 안내해 드립니다.",
    note: "필요한 서류 - 병원은 사망진단서, 자택은 검안서 (여러 부 받아 두기)",
  },
  {
    title: "빈소 마련",
    desc: "고인과 유가족의 상황에 맞는 장례식장과 빈소를 신속하게 마련하고, 부고 및 조문 준비를 지원합니다.",
    note: "비용이 드는 곳 - 장례식장 사용료 · 식대 (상주 부담). 무빈소장은 이 단계가 없습니다",
  },
  {
    title: "입관",
    desc: "염습과 입관을 전문 장례지도사가 정중하게 진행합니다. 기독교 예식의 경우 입관예배를 함께 진행할 수 있습니다.",
  },
  {
    title: "조문",
    desc: "발인 전까지 조문객을 맞이하는 기간으로, 접객·음식·주차 등 빈소 운영 전반을 지원합니다.",
  },
  {
    title: "발인",
    desc: "발인제(또는 발인예배)를 마친 뒤 장지로 이동합니다. 리무진 및 버스 등 이동 수단을 함께 준비해 드립니다.",
  },
  {
    title: "장지 안치",
    desc: "화장, 봉안, 자연장, 매장 등 선택하신 방식에 따라 장지에서 마지막 절차를 진행합니다.",
    note: "화장은 e하늘 장사정보시스템에서 예약합니다",
  },
  {
    title: "사후 지원",
    desc: "사망신고, 상속 등 행정 절차 안내와 49재 등 추모 일정까지 필요한 도움을 지속적으로 드립니다.",
    note: "사망신고는 사망 사실을 안 날부터 1개월 이내 · 안심상속 원스톱 서비스로 재산 조회",
    link: { href: "/guide/after-death-checklist", label: "임종 직후 가족이 해야 할 일 보기" },
  },
];

// 7단계를 날짜별 소제목(H2) 4개로 묶습니다. (단계 제목·설명은 그대로)
const groups: { title: string; stepIdx: number[] }[] = [
  { title: "첫째 날 · 임종 직후", stepIdx: [0, 1] },
  { title: "둘째 날 · 입관", stepIdx: [2, 3] },
  { title: "셋째 날 · 발인과 장지", stepIdx: [4, 5] },
  { title: "장례 후", stepIdx: [6] },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="SERVICE"
        title="절차안내"
        description="처음 겪는 순간이라도 당황하지 않도록, 임종 직후부터 발인 이후까지의 절차를 단계별로 안내해 드립니다."
        breadcrumbs={[{ title: "절차안내" }]}
      />

      <section className="section-padding">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="space-y-12">
              {groups.map((g) => (
                <div key={g.title}>
                  <h2 className="mb-6 font-serif text-xl font-bold md:text-2xl">{g.title}</h2>
                  <ol className="relative ml-4 border-l border-border pl-8 md:ml-0">
                    {g.stepIdx.map((idx) => {
                      const step = steps[idx];
                      return (
                        <li key={step.title} className="mb-10 last:mb-0">
                          <span className="absolute -left-[15px] flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                            {idx + 1}
                          </span>
                          <h3 className="font-serif text-lg font-bold">{step.title}</h3>
                          <p className="mt-1.5 leading-relaxed text-muted-foreground">
                            {step.desc}
                          </p>
                          {step.note && (
                            <p className="mt-3 rounded-lg bg-secondary/60 px-4 py-3 text-sm leading-relaxed text-foreground/80">
                              {step.note}
                              {step.link && (
                                <>
                                  {" "}
                                  <Link href={step.link.href} className="font-semibold text-primary underline underline-offset-2">
                                    {step.link.label}
                                  </Link>
                                </>
                              )}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
