import type { MetadataRoute } from "next";

import { getAllGuides } from "@/lib/guide";
import { SHOW_REVIEWS } from "@/lib/site-config";

const BASE_URL = "https://kuijeon.com";

// 검색엔진에 알려줄 공개 페이지 목록입니다. (어드민 페이지는 제외)
// 페이지를 새로 추가하면 아래 배열에 경로를 추가해 주세요.
// updated 는 그 페이지 내용을 마지막으로 고친 날입니다. 내용을 고치면 이 날짜도 바꿔 주세요.
const routes: { path: string; updated: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", updated: "2026-12-16", priority: 1, changeFrequency: "weekly" },
  { path: "/services/products/mubinso", updated: "2026-12-16", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/products/family", updated: "2026-12-16", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/products/general", updated: "2026-12-16", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/products/vip", updated: "2026-12-16", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/process", updated: "2026-12-16", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/estimate", updated: "2026-12-16", priority: 0.7, changeFrequency: "monthly" },
  { path: "/changwon-funeral-hall", updated: "2026-12-16", priority: 0.8, changeFrequency: "monthly" },
  ...(SHOW_REVIEWS
    ? [{ path: "/support/reviews", updated: "2026-12-07", priority: 0.8, changeFrequency: "weekly" as const }]
    : []),
  { path: "/support/faq", updated: "2026-12-07", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", updated: "2026-12-16", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", updated: "2026-12-07", priority: 0.6, changeFrequency: "yearly" },
  { path: "/terms", updated: "2026-12-07", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy", updated: "2026-12-07", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${BASE_URL}${r.path === "/" ? "" : r.path}`,
    lastModified: new Date(r.updated),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // 장례 정보 목록(/guide) 소개 문단을 고친 날. 새 글이 더 최근이면 그 날짜를 씁니다.
  const GUIDE_LIST_UPDATED = "2026-12-22";

  // '장례 정보' 글은 content/guide 파일을 읽어 자동으로 추가합니다. (lastmod = 글의 updated)
  const guides = getAllGuides();
  const guideEntries: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/guide`,
      lastModified: new Date(
        guides[0] && guides[0].updated > GUIDE_LIST_UPDATED ? guides[0].updated : GUIDE_LIST_UPDATED
      ),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...guides.map((g) => ({
      url: `${BASE_URL}/guide/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...pages, ...guideEntries];
}
