import fs from "node:fs";
import path from "node:path";

import { parseFrontmatter } from "./frontmatter";
import { renderMarkdown } from "./markdown";

// '장례 정보' 글(content/guide/*.md)을 읽는 서버 전용 모듈입니다.
// 글 1개 = 마크다운 파일 1개. 올리는 방법은 content/guide/README.md 를 보세요.

export const GUIDE_CATEGORIES = [
  "장례 준비",
  "장례 절차",
  "장례 비용",
  "장례 후 행정",
] as const;
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export type GuideFaq = { q: string; a: string };
export type GuideSource = { name: string; url: string };

export type GuideMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  category: GuideCategory;
  keywords: string[];
  faq: GuideFaq[];
  sources: GuideSource[];
};

export type Guide = GuideMeta & { html: string };

const GUIDE_DIR = path.join(process.cwd(), "content", "guide");
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function toList(v: unknown): string[] {
  if (Array.isArray(v)) return v.filter((x): x is string => typeof x === "string");
  if (typeof v === "string") {
    return v
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function toRecords(v: unknown): Record<string, string>[] {
  if (!Array.isArray(v)) return [];
  return v.filter(
    (x): x is Record<string, string> => typeof x === "object" && x !== null
  );
}

function loadFile(file: string): Guide | null {
  const slug = file.replace(/\.md$/, "");
  try {
    const raw = fs.readFileSync(path.join(GUIDE_DIR, file), "utf8");
    const { data, body } = parseFrontmatter(raw);

    const title = typeof data.title === "string" ? data.title : "";
    const description = typeof data.description === "string" ? data.description : "";
    const date = typeof data.date === "string" ? data.date : "";
    const updated = typeof data.updated === "string" && data.updated ? data.updated : date;
    const category = data.category as GuideCategory;

    const problems: string[] = [];
    if (!title) problems.push("title 없음");
    if (!description) problems.push("description 없음");
    if (!DATE_RE.test(date)) problems.push("date 형식(YYYY-MM-DD)");
    if (!DATE_RE.test(updated)) problems.push("updated 형식(YYYY-MM-DD)");
    if (!GUIDE_CATEGORIES.includes(category)) problems.push("category 값");
    if (problems.length) {
      console.error(`[guide] ${file} 를 건너뜁니다: ${problems.join(", ")}`);
      return null;
    }

    return {
      slug,
      title,
      description,
      date,
      updated,
      category,
      keywords: toList(data.keywords),
      faq: toRecords(data.faq)
        .filter((f) => f.q && f.a)
        .map((f) => ({ q: f.q, a: f.a })),
      sources: toRecords(data.sources)
        .filter((s) => s.name && s.url)
        .map((s) => ({ name: s.name, url: s.url })),
      html: renderMarkdown(body),
    };
  } catch (err) {
    console.error(`[guide] ${file} 읽기 실패:`, err);
    return null;
  }
}

/** 모든 글 (수정일 최신순, 같으면 작성일 최신순) */
export function getAllGuides(): Guide[] {
  let files: string[] = [];
  try {
    files = fs
      .readdirSync(GUIDE_DIR)
      .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md");
  } catch {
    return [];
  }
  return files
    .map(loadFile)
    .filter((g): g is Guide => g !== null)
    .sort((a, b) =>
      a.updated === b.updated
        ? b.date.localeCompare(a.date)
        : b.updated.localeCompare(a.updated)
    );
}

export function getGuide(slug: string): Guide | null {
  return getAllGuides().find((g) => g.slug === slug) ?? null;
}

/** 같은 카테고리의 다른 글 (최대 limit개) */
export function getRelatedGuides(guide: Guide, limit = 3): Guide[] {
  return getAllGuides()
    .filter((g) => g.slug !== guide.slug && g.category === guide.category)
    .slice(0, limit);
}

/** 2026-12-07 → 2026.12.07 */
export function formatGuideDate(d: string): string {
  return d.replace(/-/g, ".");
}
