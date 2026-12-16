"use client";

import { useState } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

export type GuideListItem = {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** 표시용 날짜 (예: 2026.12.07) */
  dateLabel: string;
};

const ALL = "전체";

/**
 * 장례 정보 글 목록. 상단 탭(전체 + 카테고리)을 누르면 해당 카테고리 글만 보입니다.
 * 처음에는 '전체'로 모든 글이 화면(HTML)에 나와 있습니다.
 */
export default function GuideList({
  items,
  categories,
}: {
  items: GuideListItem[];
  categories: readonly string[];
}) {
  const [active, setActive] = useState<string>(ALL);
  const tabs = [ALL, ...categories];
  const visible =
    active === ALL ? items : items.filter((g) => g.category === active);

  return (
    <>
      <div
        role="tablist"
        aria-label="장례 정보 카테고리"
        className="flex flex-wrap justify-center gap-2"
      >
        {tabs.map((tab) => {
          const selected = tab === active;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(tab)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:bg-accent"
              )}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-center text-sm text-muted-foreground">
          이 카테고리의 글을 준비하고 있습니다.
        </p>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {visible.map((g) => (
            <li key={g.slug} className="flex">
              <Link
                href={`/guide/${g.slug}`}
                className="flex w-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-accent/40 md:p-6"
              >
                <span className="w-fit rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                  {g.category}
                </span>
                <h2 className="mt-3 text-base font-semibold leading-snug text-foreground md:text-lg">
                  {g.title}
                </h2>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {g.description}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">{g.dateLabel}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
