import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import styles from "./featured-project.module.css";

interface ProjectCaseStudyLinkProps {
  href: string;
  title: string;
}

export default function ProjectCaseStudyLink({
  href,
  title,
}: ProjectCaseStudyLinkProps) {
  return (
    <Link
      href={href}
      className={styles.caseStudyLink}
      aria-label={`Explore ${title} case study`}
      data-cursor="hover"
    >
      <span>Explore Case Study</span>

      <ArrowUpRight
        size={17}
        strokeWidth={1.7}
        aria-hidden="true"
      />
    </Link>
  );
}
