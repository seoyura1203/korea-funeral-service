import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { productPlans } from "@/lib/products-data";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { faqJsonLd } from "@/lib/structured-data";

// 장례식장 이름(마산의료원장례식장, 창원장례식장 등)으로 검색해 들어온 분을 위한 안내 페이지.
// 장례식장과 제휴 관계가 아니므로, 제휴처럼 보이는 표현·로고·사진·전화번호·주소는 넣지 않습니다.
export const metadata: Metadata = buildMetadata(PAGE_SEO.funeralHall);

// 구별 장례식장 이름 (글자로만 표시)
const hallsByDistrict: { district: string; halls: string[] }[] = [
  { district: "의창구", halls: ["창원한마음병원", "창원파티마병원", "동창원"] },
  { district: "성산구", halls: ["창원시립상복공원", "창원경상대병원"] },
  { district: "마산합포구", halls: ["마산의료원", "마산연세병원(에스엠지연세병원)"] },
  { district: "마산회원구", halls: ["삼성창원병원", "영락원", "큰사랑요양병원", "동마산"] },
  { district: "진해구", halls: ["진해늘푸른", "진해세광병원", "연세에스병원", "진해연세병원"] },
];

const steps = [
  { title: "전화 상담", desc: `${siteConfig.phone}로 연락 주시면 24시간 바로 상담해 드립니다.` },
  { title: "장례지도사 방문", desc: "정하신 장례식장(또는 병원·자택)으로 담당 장례지도사가 찾아갑니다." },
  { title: "장례식장에서 장례 진행", desc: "그 장례식장에서 안치부터 입관, 발인까지 순서대로 진행합니다." },
];

const faqs = [
  {
    q: "병원 장례식장에서도 되나요?",
    a: "네. 병원 장례식장을 포함해 유족께서 정하신 장례식장으로 담당 장례지도사가 찾아가 장례를 진행합니다. 병원에서 임종하셨다면 담당 의사에게 사망진단서를 받은 뒤 연락 주세요.",
  },
  {
    q: "장례식장을 아직 못 정했어요.",
    a: "괜찮습니다. 전화로 상황을 알려 주시면 고인과 유가족의 상황에 맞는 장례식장과 빈소를 함께 알아보고 마련할 수 있도록 도와드립니다.",
  },
  {
    q: "비용은 언제 내나요?",
    a: "월 납입금이 없는 후불제로, 장례를 치른 뒤 이용한 만큼 결제합니다. 상담할 때 세부 구성과 총 비용을 먼저 안내해 드립니다.",
  },
];

// 검정에서 흰색으로 넘어가는 배경. 시작과 끝이 천천히 풀리도록 투명도를 곡선으로 나눴습니다.
const FADE_TO_WHITE = `linear-gradient(to bottom, ${[
  0, 0.009, 0.058, 0.163, 0.317, 0.5, 0.683, 0.837, 0.942, 0.991, 1,
]
  .map((alpha, i) => `rgba(255,255,255,${alpha}) ${i * 9.8}%`)
  .join(", ")})`;

const manwon = (price: number) => `${Math.round(price / 10000)}만원`;

function ContactButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={`tel:${siteConfig.phone}`}
        className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[rgb(220,38,38)] px-6 py-4 text-lg font-bold text-white shadow-md transition hover:opacity-90"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        전화 상담 {siteConfig.phone}
      </a>
      <a
        href={siteConfig.kakaoChannelUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#FEE500] px-6 py-4 text-lg font-bold text-[#191600] shadow-md transition hover:opacity-90"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 3.5C6.75 3.5 2.5 6.86 2.5 11c0 2.64 1.76 4.96 4.42 6.29-.2.72-.71 2.58-.82 2.98-.13.49.18.49.38.36.16-.1 2.5-1.7 3.52-2.4.65.09 1.32.14 2 .14 5.25 0 9.5-3.36 9.5-7.5S17.25 3.5 12 3.5Z" />
        </svg>
        카카오톡 상담
      </a>
    </div>
  );
}

export default function ChangwonFuneralHallPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      {/* 첫 화면: 메인 페이지와 같은 검은 배경에서 아래 흰색으로 이어집니다. */}
      <div className="relative overflow-hidden bg-[linear-gradient(#000_calc(100%-6px),#fff_0)] text-white">
        {/* 국화 사진(장식): 모바일은 오른쪽 위와 왼쪽 아래, PC는 오른쪽 하나만 */}
        <Image
          src="/images/funeral-hall-chrysanthemum-dark.jpg"
          alt=""
          width={1400}
          height={1400}
          priority
          sizes="(min-width: 1024px) 640px, 320px"
          className="pointer-events-none absolute -right-[162px] -top-[66px] w-[316px] lg:-right-[150px] lg:-top-[110px] lg:w-[640px] max-w-none opacity-60 mix-blend-screen"
        />
        <Image
          src="/images/funeral-hall-chrysanthemum-dark.jpg"
          alt=""
          width={1400}
          height={1400}
          sizes="320px"
          className="pointer-events-none absolute -left-[132px] bottom-[20px] w-[316px] lg:hidden max-w-none opacity-60 mix-blend-screen"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[310px] md:h-[400px]"
          style={{ backgroundImage: FADE_TO_WHITE }}
        />
        <div className="container relative max-w-3xl pb-44 pt-12 text-center md:pb-72 md:pt-20">
          <h1 className="text-balance font-serif text-[1.65rem] font-bold leading-snug md:text-4xl md:leading-snug">
            창원 어느 장례식장에서도 한국장례상조와 장례를 치를 수 있습니다
          </h1>
          <p className="mt-6 text-balance leading-relaxed text-white/85">
            유족께서 정하신 장례식장으로 장례지도사가 24시간 찾아갑니다.
            <br />
            병원 장례식장이든, 공설 장례식장이든, 유족께서 정하신 곳에서 장례를 진행합니다.
            <br />
            결정이 어려운 경우 장례식장 선정도 도와드립니다.
          </p>
          <div className="mx-auto mt-8 max-w-[290px] sm:max-w-xl">
            <ContactButtons />
          </div>
        </div>
      </div>

      <div className="container max-w-5xl pb-16 md:pb-24">
        <section>
          <h2 className="font-serif text-xl font-bold md:text-2xl">창원 지역 장례식장</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            많이 찾는 장례식장 목록이며, 목록에 없는 장례식장도 가능합니다.
          </p>
          <dl className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {hallsByDistrict.map((g) => (
              <div key={g.district} className="flex">
                <dt className="flex w-[5.75rem] shrink-0 items-center bg-accent/60 px-3 py-3.5 text-[0.95rem] font-bold text-primary md:w-36 md:px-6">
                  {g.district}
                </dt>
                <dd className="px-4 py-3 text-[0.95rem] leading-relaxed md:px-6 md:py-3.5 md:text-base">
                  {g.halls.map((h, i) => (
                    <span key={h}>
                      <span className="inline-block">
                        {h} 장례식장{i < g.halls.length - 1 && ","}
                      </span>{" "}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14">
          <h2 className="font-serif text-xl font-bold md:text-2xl">장례 상품 가격</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {productPlans.map((p) => (
              <Link
                key={p.id}
                href={`/services/products/${p.id}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-primary/40 bg-card text-center shadow-sm transition hover:border-primary hover:shadow-md active:scale-[0.98]"
              >
                <span className="px-3 pb-4 pt-5">
                  <span className="block font-bold">{p.name}</span>
                  <span className="mt-1 block text-2xl font-bold text-primary">{manwon(p.price)}</span>
                </span>
                <span className="mt-auto flex items-center justify-center gap-1 bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground">
                  자세히 보기
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-serif text-xl font-bold md:text-2xl">진행 순서</h2>
          <ol className="mt-5 grid gap-5 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-xl bg-secondary/70 px-4 py-3.5 md:px-5 md:py-5">
                <p className="font-bold">
                  {i + 1}. {s.title}
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                {/* 다음 단계로 이어지는 삼각형: 모바일은 아래쪽, PC는 오른쪽을 가리킵니다. */}
                {i < steps.length - 1 && (
                  <svg
                    viewBox="0 0 12 8"
                    className="absolute left-1/2 top-full mt-1.5 h-2 w-3 -translate-x-1/2 text-primary sm:left-full sm:top-1/2 sm:ml-1 sm:mt-0 sm:-translate-y-1/2 sm:translate-x-0 sm:-rotate-90"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M0 0h12L6 8z" />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="font-serif text-xl font-bold md:text-2xl">자주 묻는 질문</h2>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="py-4 md:py-5" open>
                <summary className="cursor-pointer list-none text-lg font-bold">Q. {f.q}</summary>
                <p className="mt-2 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-secondary/60 p-6 text-center md:p-8">
          <p className="font-serif text-xl font-bold">지금 바로 상담하세요</p>
          <p className="mt-2 text-muted-foreground">365일 24시간, 장례식장이 정해지지 않았어도 괜찮습니다.</p>
          <div className="mt-5">
            <ContactButtons />
          </div>
        </section>
      </div>
    </>
  );
}
