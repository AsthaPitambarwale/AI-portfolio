
import type { ReactNode } from "react";

/**
 * Tiny, safe renderer for chatbot answers (no HTML injection):
 *   [label](https://...)  -> clickable link
 *   https://...           -> clickable link
 *   [label](mailto:...)   -> mail link
 *   name@mail.com         -> mail link
 *   **bold**, "- " / "• " bullet lists, line breaks
 *
 * Only http(s) and mailto links are ever made clickable.
 */

const TOKEN =
  /\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)|(https?:\/\/[^\s<>()\]]*[^\s<>()\].,;:!?])|([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})|\*\*([^*]+)\*\*/g;

const linkClass =
  "underline underline-offset-2 text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 break-words font-medium transition-colors";

function pretty(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function inline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;

  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;

    if (at > last) out.push(text.slice(last, at));

    const key = `${keyPrefix}-${i++}`;

    if (m[1] && m[2]) {
      const mail = m[2].startsWith("mailto:");

      out.push(
        <a
          key={key}
          href={m[2]}
          className={linkClass}
          {...(mail
            ? {}
            : { target: "_blank", rel: "noopener noreferrer" })}
        >
          {m[1]}
        </a>,
      );
    } else if (m[3]) {
      out.push(
        <a
          key={key}
          href={m[3]}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {pretty(m[3])}
        </a>,
      );
    } else if (m[4]) {
      out.push(
        <a key={key} href={`mailto:${m[4]}`} className={linkClass}>
          {m[4]}
        </a>,
      );
    } else if (m[5]) {
      out.push(
        <strong
          key={key}
          className="font-semibold text-slate-900 dark:text-slate-100"
        >
          {m[5]}
        </strong>,
      );
    }

    last = at + m[0].length;
  }

  if (last < text.length) out.push(text.slice(last));

  return out;
}

export function RichText({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let list: string[] = [];

  const flush = (k: number) => {
    if (!list.length) return;

    blocks.push(
      <ul
        key={`ul-${k}`}
        className="my-2 list-disc space-y-1.5 pl-5 marker:text-indigo-500 dark:marker:text-indigo-400"
      >
        {list.map((item, j) => (
          <li key={j} className="pl-1">
            {inline(item, `li-${k}-${j}`)}
          </li>
        ))}
      </ul>,
    );

    list = [];
  };

  lines.forEach((line, idx) => {
    const bullet = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)$/);

    if (bullet) {
      list.push(bullet[1]);
      return;
    }

    flush(idx);

    if (line.trim() === "") return;

    blocks.push(
      <p key={`p-${idx}`} className="my-1.5 leading-relaxed">
        {inline(line, `p-${idx}`)}
      </p>,
    );
  });

  flush(lines.length);

  return (
    <div className="break-words text-slate-700 dark:text-slate-300">
      {blocks}
    </div>
  );
}
