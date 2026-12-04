import { Fragment } from "react";

/**
 * Renders a legal document from a small Markdown subset, without changing a word:
 * "# ", "## ", "### " headings, "- " list items, **bold**, paragraphs split by blank
 * lines, and line breaks inside a paragraph. Web addresses and email addresses become links.
 */

type Block =
  | { kind: "h1" | "h2" | "h3"; text: string }
  | { kind: "p"; lines: string[] }
  | { kind: "ul"; items: string[] };

function parse(md: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of md.trim().split(/\n\s*\n/)) {
    let para: string[] = [];
    let list: string[] = [];
    const flushPara = () => {
      if (para.length) blocks.push({ kind: "p", lines: para });
      para = [];
    };
    const flushList = () => {
      if (list.length) blocks.push({ kind: "ul", items: list });
      list = [];
    };
    for (const line of chunk.split("\n")) {
      const h = /^(#{1,3}) (.*)$/.exec(line);
      if (h) {
        flushPara();
        flushList();
        blocks.push({ kind: (["h1", "h2", "h3"] as const)[h[1].length - 1], text: h[2] });
      } else if (line.startsWith("- ")) {
        flushPara();
        list.push(line.slice(2));
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara();
    flushList();
  }
  return blocks;
}

const LINKS = /(https:\/\/[^\s]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

/** Turns web and email addresses into links. Trailing sentence punctuation stays outside the link. */
function linkify(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINKS)) {
    let match = m[0];
    const trail = /[.,;:)]+$/.exec(match)?.[0] ?? "";
    if (trail) match = match.slice(0, -trail.length);
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const href = match.includes("@") && !match.startsWith("http") ? `mailto:${match}` : match;
    out.push(
      <a key={`${key}-${start}`} href={href}>
        {match}
      </a>,
    );
    last = start + match.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Bold (**text**) first, then links inside each piece. */
function inline(text: string, key: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).flatMap<React.ReactNode>((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4
      ? [<strong key={`${key}-b${i}`}>{linkify(part.slice(2, -2), `${key}-b${i}`)}</strong>]
      : linkify(part, `${key}-t${i}`),
  );
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function PolicyText({ markdown }: { markdown: string }) {
  return (
    <>
      {parse(markdown).map((b, i) => {
        const key = `b${i}`;
        switch (b.kind) {
          case "h1":
            return (
              <h1 key={key} className="h1">
                {inline(b.text, key)}
              </h1>
            );
          case "h2":
            return (
              <h2 key={key} id={slugify(b.text)} className="policy__h2">
                {inline(b.text, key)}
              </h2>
            );
          case "h3":
            return (
              <h3 key={key} className="policy__h3">
                {inline(b.text, key)}
              </h3>
            );
          case "ul":
            return (
              <ul key={key} className="policy__list">
                {b.items.map((item, j) => (
                  <li key={j}>{inline(item, `${key}-${j}`)}</li>
                ))}
              </ul>
            );
          case "p":
            return (
              <p key={key}>
                {b.lines.map((line, j) => (
                  <Fragment key={j}>
                    {j > 0 && <br />}
                    {inline(line, `${key}-${j}`)}
                  </Fragment>
                ))}
              </p>
            );
        }
      })}
    </>
  );
}
