import type { Faq } from "@/lib/faq-data";
import { productPlans, type ProductPlanId } from "@/lib/products-data";
import { BASE_URL, HOME_SEO, PRODUCT_SEO } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

// 검색엔진·AI가 읽는 구조화 데이터(schema.org JSON-LD)를 만드는 헬퍼입니다.
// 화면에는 보이지 않고 페이지 HTML에만 들어갑니다.

// "서울지부 | 서울시 …;본사 | 경남 창원시 …" 형태의 주소 문자열을 분리합니다.
// 구조화 데이터에는 대표 주소 하나(본사)만 넣습니다. 본사가 없으면 첫 번째 주소를 씁니다.
function parseAddress(raw: string) {
  const entries = raw
    .split(";")
    .map((v) => v.trim())
    .filter(Boolean);
  const main = entries.find((v) => v.startsWith("본사")) ?? entries[0] ?? "";
  const [label, ...rest] = main.split("|").map((s) => s.trim());
  const street = rest.length ? rest.join(" ") : label;
  return {
    "@type": "PostalAddress",
    streetAddress: street,
    addressRegion: "경상남도",
    addressLocality: "창원시",
    addressCountry: "KR",
  };
}

// 전화번호 "1670-1024" → "+82-1670-1024" (대표번호는 국가번호 뒤에 0 없이 붙입니다)
function toInternational(phone: string) {
  const digits = phone.replace(/[^0-9]/g, "");
  return digits ? `+82-${phone.replace(/^0/, "")}` : phone;
}

// 메인의 FuneralHome 을 다른 페이지(회사소개 등)에서 가리킬 때 쓰는 고유 주소
export const ORGANIZATION_ID = `${BASE_URL}/#organization`;

// 사이트 자체 정보 (메인 페이지에 한 번만 넣습니다)
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: siteConfig.name,
    url: BASE_URL,
    inLanguage: "ko-KR",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

// 회사소개(/about) 페이지용 AboutPage. 메인의 FuneralHome 을 @id 로 연결합니다.
export function aboutPageJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `회사소개 - ${siteConfig.name}`,
    url: `${BASE_URL}/about`,
    description,
    inLanguage: "ko-KR",
    isPartOf: { "@id": `${BASE_URL}/#website` },
    about: { "@id": ORGANIZATION_ID },
    mainEntity: { "@id": ORGANIZATION_ID },
  };
}

export function organizationJsonLd(opts?: { phone?: string; email?: string }) {
  const phone = opts?.phone || siteConfig.phone;
  const email = opts?.email || siteConfig.email;

  return {
    "@context": "https://schema.org",
    "@type": "FuneralHome",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    legalName: siteConfig.name,
    // 영문 이름과 예전 이름(한국의전서비스)을 함께 알려 같은 회사로 인식되게 합니다.
    alternateName: [siteConfig.nameEn, "한국의전서비스"],
    founder: { "@type": "Person", name: "조선필" },
    logo: `${BASE_URL}/images/brand/logo-v2.png`,
    // 네이버 플레이스·블로그 주소는 받으면 여기에 추가합니다.
    sameAs: ["https://pf.kakao.com/_IXHWX"],
    description: HOME_SEO.description,
    url: BASE_URL,
    telephone: toInternational(phone),
    email,
    address: parseAddress(siteConfig.address),
    areaServed: { "@type": "City", name: "창원시" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    priceRange: "₩₩",
    makesOffer: productPlans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price,
      priceCurrency: "KRW",
      url: `${BASE_URL}/services/products/${p.id}`,
    })),
  };
}

// 상품 상세 페이지용 Service + BreadcrumbList 구조화 데이터
export function productJsonLd(planId: ProductPlanId) {
  const seo = PRODUCT_SEO[planId];
  const url = `${BASE_URL}${seo.path}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: seo.name,
      serviceType: "후불제 장례",
      description: seo.description,
      url,
      areaServed: { "@type": "City", name: "창원시" },
      provider: {
        "@type": "FuneralHome",
        name: siteConfig.name,
        url: BASE_URL,
        telephone: toInternational(siteConfig.phone),
      },
      offers: {
        "@type": "Offer",
        price: seo.price,
        priceCurrency: "KRW",
        url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: BASE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "상품안내",
          // /services/products 는 무빈소장으로 이동하는 주소라 첫 상품 페이지를 가리킵니다.
          item: `${BASE_URL}${PRODUCT_SEO.mubinso.path}`,
        },
        { "@type": "ListItem", position: 3, name: seo.name, item: url },
      ],
    },
  ];
}

// '장례 정보' 글 상세 페이지용 Article + BreadcrumbList (FAQ 는 faqJsonLd 를 함께 사용)
export function guideArticleJsonLd(g: {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
}) {
  const url = `${BASE_URL}/guide/${g.slug}`;
  const org = { "@type": "Organization", name: siteConfig.name, url: BASE_URL };

  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      datePublished: g.date,
      dateModified: g.updated,
      mainEntityOfPage: url,
      url,
      image: `${BASE_URL}/images/og-image.jpg`,
      inLanguage: "ko-KR",
      author: org,
      publisher: org,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "장례 정보", item: `${BASE_URL}/guide` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
  ];
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
