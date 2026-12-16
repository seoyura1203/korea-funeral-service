import type { Metadata } from "next";

import type { ProductPlanId } from "@/lib/products-data";
import { siteConfig } from "@/lib/site-config";

// 페이지별 검색·공유 정보(제목/설명/대표 주소)를 한 곳에서 관리합니다.
// 화면 디자인과는 무관하며, 검색엔진과 공유 미리보기가 읽는 메타데이터만 만듭니다.

export const BASE_URL = "https://kuijeon.com";
const OG_IMAGE = "/images/og-image.jpg";

type PageSeo = { path: string; title: string; description: string };

export const HOME_SEO: PageSeo = {
  path: "/",
  title: "창원 후불제 장례 한국장례상조 | 월 납입금 0원, 무빈소장 99만원",
  description:
    "창원 후불제 장례 한국장례상조. 월 납입금 없이 이용한 만큼만 결제합니다. 무빈소장 99만원·가족장 220만원·일반장 250만원·VIP 450만원, 24시간 상담 1670-1024.",
};

export const PRODUCT_SEO: Record<
  ProductPlanId,
  PageSeo & { name: string; price: number }
> = {
  mubinso: {
    path: "/services/products/mubinso",
    name: "무빈소장",
    price: 990000,
    title: "창원 무빈소장 99만원 | 후불제 장례 한국장례상조",
    description:
      "빈소 없이 간소하게 모시는 무빈소장 99만원. 장례지도사·입관지도사·고인전용 리무진(화장장 이송)이 포함된 구성을 안내합니다. 창원 24시간 상담.",
  },
  family: {
    path: "/services/products/family",
    name: "가족장",
    price: 2200000,
    title: "창원 가족장 220만원 | 후불제 장례 한국장례상조",
    description:
      "가까운 가족 중심의 3일장, 가족장 220만원. 접객도우미 2명과 차량 지원이 포함된 구성을 안내합니다. 창원 24시간 상담.",
  },
  general: {
    path: "/services/products/general",
    name: "일반장",
    price: 2500000,
    title: "창원 일반장 250만원 | 후불제 장례 한국장례상조",
    description:
      "빈소 마련부터 발인까지 표준 3일장, 일반장 250만원. 접객도우미 3명과 헌화·차량 지원 구성을 안내합니다. 창원 24시간 상담.",
  },
  vip: {
    path: "/services/products/vip",
    name: "VIP 장례",
    price: 4500000,
    title: "창원 VIP 장례 450만원 | 후불제 장례 한국장례상조",
    description:
      "격식을 갖춘 VIP 장례 450만원. 수의·관·인력·차량 구성 품목을 자세히 안내합니다. 창원 24시간 상담.",
  },
};

export const PAGE_SEO = {
  process: {
    path: "/services/process",
    title: "장례 절차 안내 - 임종부터 발인까지 | 한국장례상조",
    description:
      "임종 연락부터 이송, 빈소 마련, 입관, 조문, 발인, 장지 안치까지 장례 절차를 단계별로 안내합니다.",
  },
  estimate: {
    path: "/services/estimate",
    title: "장례비용 셀프 견적 | 한국장례상조",
    description:
      "몇 가지만 선택하면 장례 상품의 예상 비용을 바로 확인할 수 있습니다. 무빈소장 99만원부터.",
  },
  faq: {
    path: "/support/faq",
    title: "장례 자주 묻는 질문 | 한국장례상조",
    description:
      "장례비용, 무빈소장, 심야 상담, 장지 선택 등 장례에 대해 자주 묻는 질문과 답변을 모았습니다.",
  },
  about: {
    path: "/about",
    title: "회사소개 | 창원 후불제 장례 한국장례상조",
    description:
      "창원 후불제 장례 한국장례상조의 인사말, 운영 원칙, 주요 연혁을 소개합니다.",
  },
  contact: {
    path: "/contact",
    title: "장례 상담 신청 24시간 | 한국장례상조 1670-1024",
    description:
      "갑작스러운 장례, 24시간 언제든 전화(1670-1024)나 상담 신청으로 문의하세요. 상황에 맞는 상품과 비용을 안내합니다.",
  },
  funeralHall: {
    path: "/changwon-funeral-hall",
    title: "창원 장례식장 어디서나 장례 진행 | 후불제 장례 한국장례상조",
    description:
      "창원 어느 장례식장에서도 한국장례상조와 장례를 치를 수 있습니다. 정하신 장례식장으로 장례지도사가 24시간 찾아갑니다. 무빈소장 99만원부터, 상담 1670-1024.",
  },
  guide: {
    path: "/guide",
    title: "장례 정보 - 장례 준비·절차·비용 안내 | 한국장례상조",
    description:
      "임종 후 해야 할 일, 장례 절차, 장례 비용, 사망신고와 상속까지. 장례를 준비하는 분들이 자주 찾는 정보를 공식 자료를 바탕으로 정리했습니다.",
  },
} satisfies Record<string, PageSeo>;

/** '장례 정보' 글 상세 페이지 metadata. (openGraph type 은 article) */
export function buildArticleMetadata(article: {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  category: string;
  keywords: string[];
}): Metadata {
  const title = `${article.title} | ${siteConfig.name}`;
  const path = `/guide/${article.slug}`;
  return {
    title: { absolute: title },
    description: article.description,
    keywords: article.keywords.length ? article.keywords : undefined,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "ko_KR",
      siteName: siteConfig.name,
      title,
      description: article.description,
      url: path,
      publishedTime: article.date,
      modifiedTime: article.updated,
      section: article.category,
      images: [{ url: OG_IMAGE, width: 2400, height: 1260, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.description,
      images: [OG_IMAGE],
    },
  };
}

/**
 * 페이지 metadata 생성. 제목은 루트 title.template 이 덧붙지 않도록 absolute 로 넣고,
 * 대표 주소(canonical)에는 경로만 사용합니다. (?utm_… 같은 꼬리표는 포함하지 않음)
 * og:image 는 기존 이미지(/images/og-image.jpg) 그대로입니다.
 */
export function buildMetadata({ path, title, description }: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: siteConfig.name,
      title,
      description,
      url: path,
      images: [{ url: OG_IMAGE, width: 2400, height: 1260, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

/** 제목·설명은 그대로 두고 대표 주소(canonical)만 추가할 때 사용합니다. (이용약관 등) */
export function canonicalOnly(path: string): Pick<Metadata, "alternates"> {
  return { alternates: { canonical: path } };
}
