// Small pieces of the taste-skill kit's markup (public/assets), shared by the
// sections. Class names are the kit's; see public/assets/system.css.
import { Fragment } from "react";
import {
  CALENDLY_URL,
  BOOK_CALL_LONG_LABEL,
  type ExhibitLine,
} from "@/lib/constants";

// The drawn arrow a primary button carries (motion.css moves it on hover).
export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

// The page's one main action. `position` is reported to analytics.
export function BookCall({
  position,
  className = "btn btn--primary",
}: {
  position: "nav" | "hero" | "footer";
  className?: string;
}) {
  return (
    <a
      className={className}
      href={CALENDLY_URL}
      data-analytics-event="book_call_click"
      data-analytics-position={position}
    >
      {BOOK_CALL_LONG_LABEL}
      <Arrow />
    </a>
  );
}

// Comments in the muted italic; JSON keys (k), string values (s), numbers (n)
// and the HTTP verb (v) each get their own class, coloured in page.css.
const TOKEN = /("\w+"(?=:)|"[^"]*"|\b\d[\d.]*%?(?![\w-])|\bPOST\b)/;
function tokens(text: string, kind: ExhibitLine[1]) {
  if (kind === "note") return <span className="c">{text}</span>;
  return text.split(TOKEN).map((part, i) => {
    if (i % 2 === 0) return part;
    const cls = part === "POST" ? "v" : !part.startsWith('"') ? "n" : text.includes(`${part}:`) ? "k" : "s";
    return (
      <span key={i} className={cls}>
        {part}
      </span>
    );
  });
}

// The kit's `code` fragment (public/assets/ui/code), filled with our lines.
// Lines marked "hl" take the fragment's highlight.
export function CodeFragment({
  file,
  lang,
  chip,
  lines,
  hint,
}: {
  file: string;
  lang: string;
  chip?: string;
  lines: readonly ExhibitLine[];
  hint?: string;
}) {
  return (
    <div className="ui ui-panel ui-code" data-ui="code" data-ui-still>
      <div className="ui-code__tabs">
        <span className="ui-code__tab is-on">
          <i className="ui-code__lang">{lang}</i>
          {file}
        </span>
        <span className="ui-spacer" />
        {chip && (
          <span className="ui-chip ui-chip--plain ui-code__chip">{chip}</span>
        )}
      </div>
      <pre className="ui-code__pre">
        <code>
          {lines.map(([text, kind], i) => (
            <Fragment key={i}>
              <span
                className={kind === "hl" ? "ui-code__ln is-mark" : "ui-code__ln"}
                data-n={i + 1}
              >
                {text ? tokens(text, kind) : " "}
              </span>
              {"\n"}
            </Fragment>
          ))}
        </code>
      </pre>
      {hint && (
        <div className="ui-code__hint">
          <span className="ui-dot" />
          <span>{hint}</span>
        </div>
      )}
    </div>
  );
}

// A diagram card's mount point (public/assets/diagrams). The spec is the
// kit's JSON; mount.js draws it.
export function Diagram({ spec }: { spec: object }) {
  // data-dg-still: it holds its finished picture and plays while pointed at,
  // so nothing starts moving because the page scrolled.
  return <div className="dg" data-diagram={JSON.stringify(spec)} data-dg-still="" />;
}

export function Tick() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="m4.5 8.2 2.3 2.3 4.7-5" />
    </svg>
  );
}
