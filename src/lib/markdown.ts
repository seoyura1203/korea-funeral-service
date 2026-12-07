// 글 본문(마크다운)을 HTML 로 바꾸는 작은 변환기입니다. (외부 패키지 없음)
// 지원: ## / ### 소제목, 문단, 목록(-, 1.), 표, 인용(>), 구분선(---), **굵게**, *기울임*, `코드`, [링크](주소)
// 글 파일은 저장소 안의 신뢰할 수 있는 파일이지만, HTML 특수문자는 항상 이스케이프합니다.

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeUrl(url: string): string {
  const u = url.trim();
  if (/^(https?:\/\/|\/|#|tel:|mailto:)/i.test(u)) return u;
  return "#";
}

function inline(src: string): string {
  const codes: string[] = [];
  // 코드 조각은 먼저 빼 두었다가 마지막에 되돌립니다.
  let s = src.replace(/`([^`]+)`/g, (_, c: string) => {
    codes.push(`<code>${escapeHtml(c)}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = escapeHtml(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, url: string) => {
    const href = safeUrl(url.replace(/&amp;/g, "&"));
    const external = /^https?:\/\//i.test(href);
    return `<a href="${escapeHtml(href)}"${
      external ? ' target="_blank" rel="noopener noreferrer"' : ""
    }>${text}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
  s = s.replace(/\u0000(\d+)\u0000/g, (_, n: string) => codes[Number(n)]);
  return s;
}

function slugify(text: string, used: Set<string>): string {
  const base =
    text
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[^\w\s가-힣ㄱ-ㅎ-]/g, "")
      .trim()
      .replace(/\s+/g, "-") || "section";
  let slug = base;
  let n = 2;
  while (used.has(slug)) slug = `${base}-${n++}`;
  used.add(slug);
  return slug;
}

function splitRow(line: string): string[] {
  let t = line.trim();
  if (t.startsWith("|")) t = t.slice(1);
  if (t.endsWith("|")) t = t.slice(0, -1);
  return t.split("|").map((c) => c.trim());
}

const isTableSep = (l: string) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);

export function renderMarkdown(md: string): string {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  const usedIds = new Set<string>();
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    // 코드 블록
    if (line.trim().startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      out.push(`<pre><code>${escapeHtml(buf.join("\n"))}</code></pre>`);
      continue;
    }

    // 소제목 (본문 안에서 # 한 개는 쓰지 않습니다. 글 제목이 H1 이기 때문)
    const h = line.match(/^(#{2,4})\s+(.+?)\s*#*\s*$/);
    if (h) {
      const level = h[1].length;
      const html = inline(h[2]);
      out.push(`<h${level} id="${slugify(h[2], usedIds)}">${html}</h${level}>`);
      i++;
      continue;
    }

    // 구분선
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
      out.push("<hr />");
      i++;
      continue;
    }

    // 표
    if (line.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      out.push(
        `<div class="table-wrap"><table><thead><tr>${head
          .map((c) => `<th>${inline(c)}</th>`)
          .join("")}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`
      );
      continue;
    }

    // 인용
    if (/^\s*>/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      out.push(`<blockquote><p>${inline(buf.join(" "))}</p></blockquote>`);
      continue;
    }

    // 목록
    const ul = /^\s*[-*]\s+/;
    const ol = /^\s*\d+[.)]\s+/;
    if (ul.test(line) || ol.test(line)) {
      const ordered = ol.test(line);
      const marker = ordered ? ol : ul;
      const items: string[] = [];
      while (i < lines.length && marker.test(lines[i])) {
        let text = lines[i].replace(marker, "");
        i++;
        // 들여쓴 이어지는 줄은 같은 항목으로 합칩니다.
        while (
          i < lines.length &&
          lines[i].trim() &&
          /^\s{2,}\S/.test(lines[i]) &&
          !ul.test(lines[i]) &&
          !ol.test(lines[i])
        ) {
          text += " " + lines[i].trim();
          i++;
        }
        items.push(`<li>${inline(text)}</li>`);
      }
      out.push(`<${ordered ? "ol" : "ul"}>${items.join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }

    // 문단
    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,4}\s|\s*>|\s*[-*]\s+|\s*\d+[.)]\s+|```)/.test(lines[i]) &&
      !(lines[i].includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1]))
    ) {
      buf.push(lines[i].trim());
      i++;
    }
    if (buf.length === 0) {
      buf.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${inline(buf.join(" "))}</p>`);
  }

  return out.join("\n");
}
