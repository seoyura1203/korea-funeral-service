import type { Metadata } from "next";
import Link from "next/link";

import PageHeader from "@/components/layout/PageHeader";
import {
  formatGuideDate,
  GUIDE_CATEGORIES,
  getAllGuides,
} from "@/lib/guide";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.guide);

export default function GuideListPage() {
  const guides = getAllGuides();

  return (
    <>
      <PageHeader
        eyebrow="GUIDE"
        title="장례 정보"
        description="장례를 준비하는 분들이 자주 찾는 정보를 공식 자료를 바탕으로 정리했습니다."
        breadcrumbs={[{ title: "장례 정보" }]}
      />

      <section className="section-padding pt-8 md:pt-10">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            {/* 카테고리 바로가기 */}
            <nav
              aria-label="장례 정보 카테고리"
              className="flex flex-wrap justify-center gap-2"
            >
              {GUIDE_CATEGORIES.map((category) => (
                <a
                  key={category}
                  href={`#${category.replace(/\s+/g, "-")}`}
                  className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  {category}
                </a>
              ))}
            </nav>

            <div className="mt-10 space-y-12">
              {GUIDE_CATEGORIES.map((category) => {
                const items = guides.filter((g) => g.category === category);
                return (
                  <section
                    key={category}
                    id={category.replace(/\s+/g, "-")}
                    className="scroll-mt-24"
                  >
                    <h2 className="border-b border-border pb-3 font-serif text-xl font-bold md:text-2xl">
                      {category}
                    </h2>
                    {items.length === 0 ? (
                      <p className="mt-4 text-sm text-muted-foreground">
                        이 카테고리의 글을 준비하고 있습니다.
                      </p>
                    ) : (
                      <ul className="divide-y divide-border">
                        {items.map((g) => (
                          <li key={g.slug}>
                            <Link
                              href={`/guide/${g.slug}`}
                              className="block py-5 transition-colors hover:bg-accent/40"
                            >
                              <h3 className="text-base font-semibold text-foreground md:text-lg">
                                {g.title}
                              </h3>
                              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                                {g.description}
                              </p>
                              <p className="mt-2 text-xs text-muted-foreground">
                                수정일 {formatGuideDate(g.updated)}
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
