"use client";

import Link from "next/link";

import {
  ArrowUpRight,
  Hash,
} from "lucide-react";

import styles from "../blog-page.module.css";

export default function BlogSidebar({
  topics,
  onTopic,
}: {
  topics: readonly {
    label: string;
    count: number;
  }[];

  onTopic: (value: string) => void;
}) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarPanel}>
        <div className={styles.sidebarHeading}>
          <Hash
            size={20}
            aria-hidden="true"
          />

          <h3>Explore topics</h3>
        </div>

        <div className={styles.topicList}>
          {topics.map(topic => (
            <button
              key={topic.label}
              type="button"
              onClick={() => onTopic(topic.label)}
            >
              {topic.label}

              <small>{topic.count}</small>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.sidebarPanel}>
        <span className={styles.micro}>
          ABOUT THE PORTFOLIO
        </span>

        <h3>Development with purpose.</h3>

        <p>
          Explore the services, technical
          capabilities and development
          approach behind YA.
        </p>

        <Link
          href="/about"
          className={styles.articleLink}
        >
          About Yousaf
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className={styles.sidebarContact}>
        <span className={styles.micro}>
          HAVE A PROJECT IN MIND?
        </span>

        <h3>Let&apos;s build something.</h3>

        <Link
          href="/contact?mode=brief"
          className={styles.primaryButton}
        >
          Get in Touch
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </aside>
  );
}