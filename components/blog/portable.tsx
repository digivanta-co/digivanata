import type { PortableTextComponents } from "@portabletext/react";
import { urlForImage } from "@/sanity/image";

/** Stable id from a heading block's text — matches the page TOC slugs. */
function headingId(value: unknown): string | undefined {
  const children = (value as { children?: ReadonlyArray<{ text?: unknown }> } | undefined)?.children ?? [];
  const text = children.map((c) => (typeof c.text === "string" ? c.text : "")).join("");
  const id = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return id || undefined;
}

export const portableComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children, value }) => <h2 id={headingId(value)}>{children}</h2>,
    h3: ({ children, value }) => <h3 id={headingId(value)}>{children}</h3>,
    h4: ({ children, value }) => <h4 id={headingId(value)}>{children}</h4>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul className="blog-ul">{children}</ul>,
    number: ({ children }) => <ol className="blog-ol">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    code: ({ children }) => <code>{children}</code>,
    link: ({ children, value }) => {
      const href: string = value?.href || "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          className="blog-link"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const url = urlForImage(value).width(1400).fit("max").auto("format").url();
      return (
        <figure className="blog-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={value.alt || ""} loading="lazy" />
          {value.alt ? <figcaption>{value.alt}</figcaption> : null}
        </figure>
      );
    },
    table: ({ value }) => {
      const v = value as { data?: string; header?: boolean };
      const raw = typeof v.data === "string" ? v.data.trim() : "";
      if (!raw) return null;

      // A markdown separator row like |---|:--:|---|
      const isSeparator = (line: string) => /-/.test(line) && /^[\s|:-]+$/.test(line);
      const parseRow = (line: string): string[] => {
        if (line.includes("\t")) return line.split("\t").map((c) => c.trim()); // spreadsheet paste
        const cells = line.split("|").map((c) => c.trim());
        if (cells.length > 1 && cells[0] === "") cells.shift(); // drop leading |
        if (cells.length > 1 && cells[cells.length - 1] === "") cells.pop(); // drop trailing |
        return cells;
      };

      const rows = raw
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l && !isSeparator(l))
        .map(parseRow);
      if (!rows.length) return null;

      const useHeader = v.header !== false;
      const headRow = useHeader ? rows[0] : null;
      const bodyRows = useHeader ? rows.slice(1) : rows;
      return (
        <div className="blog-table-wrap">
          <table className="blog-table">
            {headRow ? (
              <thead>
                <tr>
                  {headRow.map((c, i) => (
                    <th key={i}>{c}</th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {bodyRows.map((row, r) => (
                <tr key={r}>
                  {row.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },
};
