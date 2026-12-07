// 글 파일 맨 위(frontmatter)를 읽는 아주 작은 파서입니다. (외부 패키지 없음)
// 지원하는 형식은 content/guide/README.md 에 적힌 것만입니다:
//   key: 값
//   key: [값1, 값2]
//   key:
//     - 값
//     - q: 질문        (목록 안의 항목이 여러 칸이면 "- 첫칸:" 뒤에 들여쓴 칸을 이어서 씀)
//       a: 답변

export type FrontmatterValue =
  | string
  | string[]
  | Record<string, string>[];

function unquote(v: string): string {
  const t = v.trim();
  if (
    t.length >= 2 &&
    ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'")))
  ) {
    return t.slice(1, -1);
  }
  return t;
}

function splitKeyValue(line: string): [string, string] | null {
  const idx = line.indexOf(":");
  if (idx <= 0) return null;
  const key = line.slice(0, idx).trim();
  if (!/^[A-Za-z_][\w-]*$/.test(key)) return null;
  return [key, line.slice(idx + 1).trim()];
}

export function parseFrontmatter(raw: string): {
  data: Record<string, FrontmatterValue>;
  body: string;
} {
  const text = raw.replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
  if (!match) return { data: {}, body: text };

  const lines = match[1].split("\n");
  const data: Record<string, FrontmatterValue> = {};
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) {
      i++;
      continue;
    }
    const kv = splitKeyValue(line);
    if (!kv || /^\s/.test(line)) {
      i++;
      continue;
    }
    const [key, value] = kv;
    i++;

    if (value) {
      if (value.startsWith("[") && value.endsWith("]")) {
        data[key] = value
          .slice(1, -1)
          .split(",")
          .map(unquote)
          .filter(Boolean);
      } else {
        data[key] = unquote(value);
      }
      continue;
    }

    // 값이 비어 있으면 아래 줄의 "- ..." 목록을 읽습니다.
    const items: (string | Record<string, string>)[] = [];
    let current: Record<string, string> | null = null;
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim()) {
        i++;
        continue;
      }
      if (!/^\s/.test(l)) break;
      const trimmed = l.trim();
      if (trimmed.startsWith("- ")) {
        const rest = trimmed.slice(2).trim();
        const inner = splitKeyValue(rest);
        if (inner) {
          current = { [inner[0]]: unquote(inner[1]) };
          items.push(current);
        } else {
          current = null;
          items.push(unquote(rest));
        }
      } else if (current) {
        const inner = splitKeyValue(trimmed);
        if (inner) current[inner[0]] = unquote(inner[1]);
      }
      i++;
    }
    data[key] = items as FrontmatterValue;
  }

  return { data, body: text.slice(match[0].length) };
}
