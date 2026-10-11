"use client";

import { useEffect, useState } from "react";
import type { Section } from "@/lib/content/rehype-section-index";

/**
 * The reading line, as a fraction of the viewport height from the top. It
 * has to sit below the sticky header (from 1024 px, --header-height, or
 * --header-height-compact once stuck): a quarter of any desktop viewport is
 * well past either.
 */
const readingLine = 0.25;

// Two renderings of the same index, one per layout; CSS shows one at a time
// (display: none also hides the other from screen readers).
const compactLabelId = "section-index-label-compact";
const railLabelId = "section-index-label";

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

  const list = (
    <ol className="section-list">
      {sections.map(({ id, text }) => (
        <li key={id}>
          {/* The current section carries a mark, not only a colour: a bar
              in the warm ink beside it, and weight. It switches instantly. */}
          <a href={`#${id}`} aria-current={id === active ? "true" : undefined}>
            {text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {/* Narrow screens: folded under one line, so it never pushes the
          Overview down. A native <details>: keyboard and screen readers
          already know it. */}
      <nav aria-labelledby={compactLabelId} className="case-index-compact">
        <details>
          <summary id={compactLabelId}>{label}</summary>
          {list}
        </details>
      </nav>
      <nav aria-labelledby={railLabelId} className="case-index-rail">
        <p id={railLabelId} className="text-small font-semibold">
          {label}
        </p>
        {list}
      </nav>
    </>
  );
}
