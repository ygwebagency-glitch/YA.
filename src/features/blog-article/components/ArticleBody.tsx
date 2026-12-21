import type { BlogArticle } from "@/types/blog";

import {
  getArticleSectionId,
} from "../article.utils";

import styles from "../article.module.css";

export default function ArticleBody({
  article,
}: {
  article: BlogArticle;
}) {
  return (
    <div
      id="article-reading-body"
      className={styles.articleBody}
    >
      {article.sections.map(
        (section, index) => (
          <section
            key={section.id}
            id={getArticleSectionId(index)}
            className={styles.articleSection}
          >
            <div className={styles.sectionNumber}>
              {String(index + 1).padStart(2, "0")}
              {" / "}
              INSIGHTS
            </div>

            <h2>{section.heading}</h2>

            {section.paragraphs.map(
              (paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>
                  {paragraph}
                </p>
              )
            )}

            {Boolean(section.bullets?.length) && (
              <div className={styles.checklist}>
                <span className={styles.micro}>
                  KEY POINTS
                </span>

                <ul>
                  {section.bullets?.map(
                    (bullet, bulletIndex) => (
                      <li key={bulletIndex}>
                        {bullet}
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}
          </section>
        )
      )}

      <div className={styles.articleTags}>
        {article.tags.map(tag => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}