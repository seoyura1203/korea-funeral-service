"use client";

import Image from "next/image";
import { Check, Phone } from "lucide-react";

import { productPlans } from "@/lib/products-data";
import { siteConfig } from "@/lib/site-config";

/**
 * 히어로 섹션. PC/모바일 모두 동일한 구성입니다:
 * 1) 검은 배경의 "장례, 우리는 왜 미리 준비하기 어려울까요?" 말풍선 섹션
 * 2) 그 아래로 이어지는 정적 이미지(이미지 자체 하단에 흰색 페이드가 포함되어
 *    있어 다음 섹션과 자연스럽게 연결됩니다)
 * 두 영역은 이미지 상단의 검은 그라디언트로 부드럽게 이어집니다.
 */
export default function HeroSection({ phone = siteConfig.phone }: { phone?: string }) {
  // 팝업을 없앴으므로 페이지가 뜨자마자 말풍선 애니메이션이 시작됩니다.
  const bubbleAnim = "animate-fade-in";

  const mubinsoPrice = Math.round(
    productPlans.find((p) => p.id === "mubinso")!.price / 10000
  );

  return (
    <section className="relative overflow-hidden">
      {/* 페이지의 대표 제목(H1). 디자인은 그대로 두고 검색엔진·AI·스크린리더용으로만 제공합니다. */}
      <h1 className="sr-only">
        월 납입금 0원 후불제 장례, 한국장례상조 - 무빈소장 {mubinsoPrice}
        만원부터 24시간 상담
      </h1>

      {/* 첫 화면: 지금 장례가 난 분이 스크롤 없이 바로 보고 연락할 수 있는 영역.
          애니메이션 없이 서버에서 바로 그려지는 글자라 첫 화면에 즉시 보입니다.
          전화·카톡 링크는 GoogleTag.tsx 의 클릭 감지로 phone_click / kakao_click 이 그대로 집계됩니다. */}
      <div className="bg-black px-6 pb-12 pt-12 text-center md:pb-16 md:pt-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-semibold text-white/70 md:text-base">
            365일 24시간 즉시 출동
          </p>
          <h2 className="mt-3 font-serif text-[1.9rem] font-bold leading-snug text-white md:text-5xl">
            창원 어느 장례식장이든,
            <br />
            24시간 바로 갑니다
          </h2>
          <ul className="mt-7 flex flex-col gap-2.5 md:flex-row md:justify-center md:gap-3">
            {[
              "월 납입금 0원 후불제",
              `무빈소장 ${mubinsoPrice}만원부터`,
              "견적 먼저 안내",
            ].map((t) => (
              <li
                key={t}
                className="flex items-center justify-center gap-2 rounded-xl bg-neutral-800 px-4 py-3 text-base font-bold text-white md:px-5"
              >
                <Check className="h-4 w-4 shrink-0 text-[#FEE500]" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col gap-3 md:mx-auto md:max-w-xl md:flex-row">
            <a
              href={`tel:${phone}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[rgb(220,38,38)] px-6 py-4 text-lg font-bold text-white shadow-xl transition hover:opacity-90"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              전화 상담 {phone}
            </a>
            <a
              href={siteConfig.kakaoChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#FEE500] px-6 py-4 text-lg font-bold text-[#191600] shadow-xl transition hover:opacity-90"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 3.5C6.75 3.5 2.5 6.86 2.5 11c0 2.64 1.76 4.96 4.42 6.29-.2.72-.71 2.58-.82 2.98-.13.49.18.49.38.36.16-.1 2.5-1.7 3.52-2.4.65.09 1.32.14 2 .14 5.25 0 9.5-3.36 9.5-7.5S17.25 3.5 12 3.5Z" />
              </svg>
              카카오톡 상담
            </a>
          </div>
        </div>
      </div>

      {/* 상조 가입 전 흔한 불안 요소 - 말풍선 3개 (첫 화면 아래로 이동) */}
      <div className="relative space-y-5 border-t border-white/10 bg-black px-6 pb-10 pt-14 md:pb-14 md:pt-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="pb-1 text-center font-serif text-[2rem] font-bold leading-snug text-white md:text-4xl">
            장례, 우리는 왜 미리 준비하기 어려울까요?
          </h2>
          <div className="mt-5 space-y-5 md:mx-auto md:max-w-md">
            <div className="flex justify-start">
              <div
                className={`relative max-w-[78%] ${bubbleAnim} rounded-2xl bg-neutral-800 px-5 py-4 text-center text-base font-bold leading-snug text-white [animation-duration:0.7s] [animation-fill-mode:backwards]`}
                style={{ animationDelay: "0ms" }}
              >
                장례, 추가비용이 너무 많이 붙어요.
                <span className="absolute -bottom-1.5 left-7 h-3 w-3 rotate-45 bg-neutral-800" />
              </div>
            </div>
            <div className="flex justify-end">
              <div
                className={`relative max-w-[78%] ${bubbleAnim} rounded-2xl bg-neutral-800 px-5 py-4 text-center text-base font-bold leading-snug text-white [animation-duration:0.7s] [animation-fill-mode:backwards]`}
                style={{ animationDelay: "200ms" }}
              >
                달마다 부담스럽게 납입금을 내야해요.
                <span className="absolute -bottom-1.5 right-7 h-3 w-3 rotate-45 bg-neutral-800" />
              </div>
            </div>
            <div className="flex justify-start">
              <div
                className={`relative max-w-[78%] ${bubbleAnim} rounded-2xl bg-neutral-800 px-5 py-4 text-center text-base font-bold leading-snug text-white [animation-duration:0.7s] [animation-fill-mode:backwards]`}
                style={{ animationDelay: "400ms" }}
              >
                상조 가입하기에 번거로워요.
                <span className="absolute -bottom-1.5 left-7 h-3 w-3 rotate-45 bg-neutral-800" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 모바일 이미지 */}
      <div className="relative aspect-[1623/2149] w-full md:hidden">
        <Image
          src="/images/hero-mobile.jpg"
          alt="한국장례상조"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black to-transparent" />
        {/* 아래 섹션이 겹치는 지점(약 58% 지점) 전에 완전히 흰색이 되도록
            보장하는 하단 페이드입니다. */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_20%,white_50%)]" />
      </div>

      {/* PC 이미지 */}
      <div className="relative hidden aspect-[3840/1600] w-full md:block">
        <Image
          src="/images/hero-desktop.jpg"
          alt="한국장례상조"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black to-transparent" />
      </div>
    </section>
  );
}
