import { ArrowUpRight } from "lucide-react";

import type { BlogSource } from "@/types/blog";

import {
  getSafeSourceUrl,
} from "../article.utils";

import styles from "../article.module.css";

export default function ArticleReferences({
  sources,
}: {
  sources: readonly BlogSource[];
}) {
  const valid = sources.flatMap(source => {
    const url = getSafeSourceUrl(source.url);

    return url
      ? [{ ...source, url }]
      : [];
  });

  if (!valid.length) return null;

  return (
    <section className={styles.references}>
      <h2>Sources & further reading</h2>

      <ol>
        {valid.map((source, index) => (
          <li key={`${source.url}-${index}`}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {source.title}

              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}