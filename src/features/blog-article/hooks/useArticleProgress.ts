"use client";

import {
  useEffect,
  useState,
} from "react";

export function useArticleProgress(
  sectionCount: number
) {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;

    function update() {
      const article = document.getElementById(
        "article-reading-body"
      );

      if (!article) return;

      const rect = article.getBoundingClientRect();

      const offset = 140;

      const distance = Math.max(
        1,
        rect.height -
          window.innerHeight +
          offset
      );

      const percentage =
        rect.bottom <= window.innerHeight
          ? 100
          : Math.max(
              0,
              Math.min(
                100,
                ((offset - rect.top) / distance) * 100
              )
            );

      setProgress(Math.round(percentage));

      let current = 0;

      for (let index = 0; index < sectionCount; index++) {
        const section = document.getElementById(
          `article-section-${index + 1}`
        );

        if (
          section &&
          section.getBoundingClientRect().top <= 180
        ) {
          current = index;
        }
      }

      setActive(current);
    }

    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    window.addEventListener(
      "scroll",
      schedule,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      schedule
    );

    const observer = new ResizeObserver(schedule);

    const article = document.getElementById(
      "article-reading-body"
    );

    if (article) observer.observe(article);

    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();

      window.removeEventListener(
        "scroll",
        schedule
      );

      window.removeEventListener(
        "resize",
        schedule
      );
    };
  }, [sectionCount]);

  return { progress, active };
}