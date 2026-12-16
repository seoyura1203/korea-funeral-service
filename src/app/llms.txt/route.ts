import { getAllGuides } from "@/lib/guide";
import { productPlans } from "@/lib/products-data";
import { BASE_URL, PRODUCT_SEO } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

// AI 서비스(ChatGPT·Gemini·Claude 등)가 회사와 상품을 빠르게 파악하도록 돕는 안내 파일 (/llms.txt).
// 상품 가격은 products-data.ts, 글 목록은 content/guide 를 그대로 읽으므로 따로 고칠 필요가 없습니다.
// 정의문은 회사소개(/about)의 "한국장례상조는 어떤 곳인가요?" 문장과 같습니다.
export const dynamic = "force-static";

export function GET() {
  const manwon = (n: number) => `${Math.round(n / 10000)}만원`;
  const products = productPlans
    .map((p) => {
      const seo = PRODUCT_SEO[p.id];
      return `- [${seo.name}](${BASE_URL}${seo.path}): ${manwon(p.price)}`;
    })
    .join("\n");
  const guides = getAllGuides()
    .map((g) => `- [${g.title}](${BASE_URL}/guide/${g.slug})`)
    .join("\n");

  const body = `# 한국장례상조

> 한국장례상조(구 한국의전서비스)는 경남 창원에서 운영하는 후불제 장례 업체입니다. 미리 가입하거나 매달 내는 돈 없이, 장례가 생겼을 때 상담하고 발인 전에 정산합니다.

- 홈페이지: ${BASE_URL}
- 본사: 경상남도 창원시 의창구 의창대로211번길 2, 202호
- 서비스 지역: 창원 전 지역 (의창구 · 성산구 · 마산합포구 · 마산회원구 · 진해구)
- 회사소개: ${BASE_URL}/about

## 장례 상품 (월 납입금 0원 후불제, 장례식장 사용료 별도)

${products}

## 상담 방법

- 전화: ${siteConfig.phone} (연중무휴 24시간)
- 카카오톡 상담: ${siteConfig.kakaoChannelUrl}
- 상담 신청: ${BASE_URL}/contact
- 셀프 견적: ${BASE_URL}/services/estimate

## 장례 정보 글

${guides}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
