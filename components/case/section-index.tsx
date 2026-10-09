"use client";

import { useEffect, useState } from "react";
import type { Section } from "@/lib/content/rehype-section-index";

/**
 * The reading line, as a fraction of the viewport height from the top. If
 * DESIGN.md adds a sticky header, it has to sit below it.
 */
const readingLine = 0.25;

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
    <nav aria-label={label}>
      <ol>
        {sections.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === active ? "true" : undefined}
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
