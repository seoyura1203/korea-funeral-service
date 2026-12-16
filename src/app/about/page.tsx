import type { Metadata } from "next";
import Image from "next/image";
import { HeartHandshake, ShieldCheck, Sparkles, Users2 } from "lucide-react";

import PageHeader from "@/components/layout/PageHeader";
import MasterIntroSection from "@/components/sections/MasterIntroSection";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { history } from "@/lib/history-data";
import { aboutPageJsonLd } from "@/lib/structured-data";

import { buildMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.about);

// "한국장례상조는 어떤 곳인가요?" 정의문. 검색엔진·AI가 회사를 설명할 때 그대로 인용할 수 있도록
// 글자로 넣습니다. (llms.txt 의 정의문과 같은 문장)
const DEFINITION =
  "한국장례상조(구 한국의전서비스)는 경남 창원에서 운영하는 후불제 장례 업체입니다. 미리 가입하거나 매달 내는 돈 없이, 장례가 생겼을 때 상담하고 발인 전에 정산합니다.";

const companyFacts: { label: string; value: string }[] = [
  { label: "상호", value: "한국장례상조 (옛 이름: 한국의전서비스)" },
  { label: "대표", value: "조선필" },
  { label: "본사", value: "경상남도 창원시 의창구 의창대로211번길 2, 202호" },
  { label: "운영 방식", value: "후불제 장례 · 미리 받는 돈(선수금) 없음 · 발인 전 정산" },
  { label: "서비스 지역", value: "창원 전 지역 (의창구 · 성산구 · 마산합포구 · 마산회원구 · 진해구)" },
  { label: "상담", value: "연중무휴 24시간 · 전화 1670-1024 · 카카오톡 상담" },
  { label: "사업자 정보", value: "사업자등록번호 586-99-01924 · 통신판매업 신고 제2026-마산회원-0281호" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "정직한 비용",
    desc: "견적을 드릴 때 상품에 포함된 것과 장례식장 사용료처럼 따로 드는 비용을 처음부터 나눠 안내합니다. 선택에 따라 달라지는 항목은 정하기 전에 금액을 먼저 말씀드립니다.",
  },
  {
    icon: HeartHandshake,
    title: "고객 중심",
    desc: "슬픔에 잠긴 유가족의 입장에서 가장 먼저 생각합니다.",
  },
  {
    icon: Users2,
    title: "전문성",
    desc: "체계적으로 교육받은 전문 인력이 전 과정을 지원합니다.",
  },
  {
    icon: Sparkles,
    title: "예를 다하는 절차",
    desc: "전통과 종교적 예법을 존중하는 격식 있는 진행을 원칙으로 합니다.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd(DEFINITION)) }}
      />
      <PageHeader
        eyebrow="ABOUT"
        title="회사소개"
        description="한국장례상조가 걸어온 길, 지키는 원칙, 그리고 함께한 순간들을 소개합니다."
        breadcrumbs={[{ title: "회사소개" }]}
      />

      {/* 명장 소개 (메인페이지와 동일한 섹션) */}
      <MasterIntroSection />

      {/* 회사 정의와 기본 정보 (글자 표) */}
      <section className="section-padding">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">
              한국장례상조는 어떤 곳인가요?
            </h2>
            <p className="mt-6 leading-loose text-foreground/90">{DEFINITION}</p>
            <table className="mt-8 w-full border-collapse overflow-hidden rounded-xl border border-border text-left text-sm md:text-base">
              <tbody>
                {companyFacts.map((f) => (
                  <tr key={f.label} className="border-b border-border last:border-b-0">
                    <th
                      scope="row"
                      className="w-24 bg-secondary/50 px-4 py-3 align-top font-semibold md:w-36"
                    >
                      {f.label}
                    </th>
                    <td className="px-4 py-3 leading-relaxed text-foreground/90">{f.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 인사말 */}
      <section className="section-padding">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">
              인사말
            </h2>
            <div className="mt-6 space-y-6 leading-loose text-foreground/90">
              <p>
                소중한 분을 떠나보내는 마지막 순간, 그 어느 때보다 신중하고
                세심한 손길이 필요합니다. 한국장례상조는 그 순간을 함께하는
                동반자로서, 예를 다하는 장례 문화를 만들어가고자 합니다.
              </p>
              <p>
                저희는 일반 장례 절차뿐 아니라 기독교 예식에 따른 장례까지
                폭넓게 경험한 전문 인력을 바탕으로, 고객 한 분 한 분의
                상황에 맞는 최선의 절차를 제안해 드리고 있습니다. 임종
                직후의 당혹스러운 순간부터 발인, 그 이후의 장지 안내까지
                모든 과정을 투명하고 정직하게 안내해 드리겠습니다.
              </p>
              <p>
                장례는 단순한 절차가 아니라, 고인의 삶을 기리고 남은 이들이
                위로받는 시간이라고 믿습니다. 한국장례상조는 그 믿음을
                바탕으로 앞으로도 신뢰받는 상조 서비스가 되기 위해 최선을
                다하겠습니다.
              </p>
              <p className="pt-2 text-right font-serif text-lg font-semibold">
                한국장례상조 임직원 일동
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 경영철학 */}
      <section className="section-padding bg-secondary/30">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">
              경영철학
            </h2>
            <p className="mt-3 text-muted-foreground">
              한국장례상조는 다음 네 가지 원칙을 바탕으로 서비스를
              제공합니다.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-2.5 md:gap-6 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title}>
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-primary">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{v.title}</CardTitle>
                  <CardDescription>{v.desc}</CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl rounded-xl bg-card p-8 text-center md:p-12">
            <p className="font-serif text-xl font-semibold leading-relaxed md:text-2xl">
              &ldquo;마지막까지 예를 다하는 것이 진정한 위로입니다&rdquo;
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              한국장례상조 경영 원칙
            </p>
          </div>
        </div>
      </section>

      {/* 연혁 / 주요 이력 */}
      <section className="section-padding">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">
              연혁 및 주요 이력
            </h2>
            <p className="mt-3 text-muted-foreground">
              오랜 경험을 바탕으로 국가적 행사와 크고 작은 장례를 함께해
              왔습니다.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-2.5 md:gap-6 lg:grid-cols-3">
            {history.map((h) => (
              <div
                key={h.title}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="relative aspect-[450/339] w-full">
                  <Image
                    src={h.image}
                    alt={h.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 400px, 90vw"
                  />
                </div>
                <div className="p-5">
                  <p className="font-semibold text-foreground">{h.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {h.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
