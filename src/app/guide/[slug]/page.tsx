import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  formatGuideDate,
  getAllGuides,
  getGuide,
  getRelatedGuides,
} from "@/lib/guide";
import { getSiteSettings } from "@/lib/queries";
import { formatPrice, productPlans } from "@/lib/products-data";
import { buildArticleMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { faqJsonLd, guideArticleJsonLd } from "@/lib/structured-data";

// content/guide 에 없는 주소는 404 로 처리합니다.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const guide = getGuide(params.slug);
  if (!guide) return {};
  return buildArticleMetadata(guide);
}

// 본문(마크다운 변환 결과)에 쓰이는 글 스타일. 사이트 글꼴·색을 그대로 따릅니다.
const PROSE =
  "text-[1rem] text-foreground/90 " +
  "[&_h2]:mt-12 [&_h2]:scroll-mt-24 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-snug [&_h2]:text-foreground " +
  "[&_h3]:mt-8 [&_h3]:scroll-mt-24 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-foreground " +
  "[&_p]:mt-4 [&_p]:leading-8 " +
  "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:leading-8 " +
  "[&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol]:leading-8 " +
  "[&_strong]:font-semibold [&_strong]:text-foreground " +
  "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 " +
  "[&_blockquote]:mt-6 [&_blockquote]:border-l-4 [&_blockquote]:border-border [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground " +
  "[&_hr]:my-10 [&_hr]:border-border " +
  "[&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm " +
  "[&_pre]:mt-4 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:p-4 " +
  "[&_.table-wrap]:mt-6 [&_.table-wrap]:overflow-x-auto [&_.table-wrap]:rounded-xl [&_.table-wrap]:border [&_.table-wrap]:border-border " +
  "[&_table]:w-full [&_table]:min-w-[480px] [&_table]:border-collapse [&_table]:text-sm " +
  "[&_th]:bg-secondary/60 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-semibold " +
  "[&_td]:border-t [&_td]:border-border [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_td]:leading-relaxed";

export default async function GuideArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const guide = getGuide(params.slug);
  if (!guide) notFound();

  const related = getRelatedGuides(guide, 3);
  const settings = await getSiteSettings();
  const phone = settings.phone || siteConfig.phone;
  const telHref = `tel:${phone.replace(/[^0-9+]/g, "")}`;

  const jsonLd: object[] = [...guideArticleJsonLd(guide)];
  if (guide.faq.length > 0) jsonLd.push(faqJsonLd(guide.faq));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="section-padding pt-10 md:pt-14">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            {/* 카테고리 → 제목(H1) → 수정일 */}
            <p className="text-center text-sm font-medium text-primary">
              <Link href="/guide" className="hover:underline">
                {guide.category}
              </Link>
            </p>
            <h1 className="mt-3 text-center font-serif text-2xl font-bold leading-snug md:text-4xl md:leading-snug">
              {guide.title}
            </h1>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              수정일{" "}
              <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time>
            </p>

            {/* 본문 */}
            <div
              className={`mt-10 ${PROSE}`}
              dangerouslySetInnerHTML={{ __html: guide.html }}
            />

            {/* 자주 묻는 질문 - 펼친 상태로 항상 화면에 보입니다 */}
            {guide.faq.length > 0 && (
              <section className="mt-14" aria-labelledby="guide-faq">
                <h2
                  id="guide-faq"
                  className="font-serif text-2xl font-bold text-foreground"
                >
                  자주 묻는 질문
                </h2>
                <dl className="mt-4 divide-y divide-border border-y border-border">
                  {guide.faq.map((f) => (
                    <div key={f.q} className="py-5">
                      <dt className="text-base font-semibold text-foreground md:text-lg">
                        {f.q}
                      </dt>
                      <dd className="mt-2 leading-8 text-foreground/90">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* 참고 자료 */}
            {guide.sources.length > 0 && (
              <section className="mt-12" aria-labelledby="guide-sources">
                <h2
                  id="guide-sources"
                  className="font-serif text-xl font-bold text-foreground"
                >
                  참고 자료
                </h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-6 text-sm leading-relaxed text-muted-foreground">
                  {guide.sources.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2 hover:text-foreground"
                      >
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 상담 안내 상자 */}
            <aside className="mt-12 rounded-2xl border border-border bg-secondary/60 p-6 text-center md:p-8">
              <p className="font-serif text-xl font-bold text-foreground md:text-2xl">
                장례 상담 24시간 {phone}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                상황에 맞는 장례 방식과 비용을 순서대로 안내해 드립니다.
              </p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <a href={telHref}>
                    <Phone />
                    전화 상담 {phone}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">상담 신청</Link>
                </Button>
              </div>
            </aside>

            {/* 관련 상품 */}
            <section className="mt-12" aria-labelledby="guide-products">
              <h2
                id="guide-products"
                className="font-serif text-xl font-bold text-foreground"
              >
                관련 상품
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                {productPlans.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/services/products/${p.id}`}
                      className="block rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:bg-accent/50"
                    >
                      <span className="block font-semibold text-foreground">
                        {p.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {formatPrice(p.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* 같은 카테고리의 다른 글 */}
            {related.length > 0 && (
              <section className="mt-12" aria-labelledby="guide-related">
                <h2
                  id="guide-related"
                  className="font-serif text-xl font-bold text-foreground"
                >
                  {guide.category} 다른 글
                </h2>
                <ul className="mt-3 divide-y divide-border border-y border-border">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/guide/${r.slug}`}
                        className="block py-4 hover:text-primary"
                      >
                        <span className="font-medium">{r.title}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          수정일 {formatGuideDate(r.updated)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
