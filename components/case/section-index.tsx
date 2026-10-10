"use client";

import { useEffect, useState } from "react";
import type { Section } from "@/lib/content/rehype-section-index";

/**
 * The reading line, as a fraction of the viewport height from the top. If
 * DESIGN.md adds a sticky header, it has to sit below it.
 */
const readingLine = 0.25;

const labelId = "section-index-label";

type SectionIndexProps = { sections: Section[]; label: string };

/**
 * The case's ## as a list of links. Without JavaScript it is just that list;
 * with it, the section being read gets aria-current="true": the last one whose
 * heading has crossed the reading line, or the last one at the end of the
 * page. Above the first heading, none.
 */
export function SectionIndex({ sections, label }: SectionIndexProps) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const headings = sections
      .map(({ id }) => document.getElementById(id))
      .filter((heading) => heading !== null);
    const end = document.querySelector("[data-section-end]");
    let atEnd = false;

    const update = () => {
      const line = window.innerHeight * readingLine;
      const passed = headings.filter(
        (heading) => heading.getBoundingClientRect().top <= line,
      );
      setActive((atEnd ? headings : passed).at(-1)?.id);
    };

    // The observed area is everything above the reading line, so a heading
    // changes state exactly when it crosses the line, even on a jump that
    // skips past it (a link from the index, or a reload halfway down).
    const crossings = new IntersectionObserver(update, {
      rootMargin: `100000px 0px -${(1 - readingLine) * 100}% 0px`,
    });
    const reachedEnd = new IntersectionObserver(([entry]) => {
      atEnd = entry.isIntersecting;
      update();
    });

    // Both observers report once on observe, which sets the first state.
    headings.forEach((heading) => crossings.observe(heading));
    if (end) reachedEnd.observe(end);

    return () => {
      crossings.disconnect();
      reachedEnd.disconnect();
    };
  }, [sections]);

  return (
    <nav aria-labelledby={labelId} className="case-index text-sm">
      <p id={labelId} className="mb-3 font-semibold text-muted-foreground">
        {label}
      </p>
      <ol className="grid gap-2">
        {sections.map(({ id, text }) => (
          <li key={id}>
            {/* The current section carries a mark, not only a colour: a
                square in the warm ink, and weight. It hangs left of the text, so the
                list aligns with the page. It switches instantly. */}
            <a
              href={`#${id}`}
              aria-current={id === active ? "true" : undefined}
              className="-ml-3.5 flex items-baseline gap-2 no-underline before:size-1.5 before:shrink-0 before:-translate-y-[0.1em] before:content-[''] hover:underline aria-[current]:font-semibold aria-[current]:before:bg-mark"
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
