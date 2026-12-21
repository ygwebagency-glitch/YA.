import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import type {
  ProjectImage,
} from "@/types/projects";

import CaseStudyImage from "./CaseStudyImage";

import styles from "../case-study.module.css";

export default function CaseStudyGallery({
  images,
}: {
  images: readonly ProjectImage[];
}) {
  const uniqueImages = images.filter(
    (image, index, all) =>
      Boolean(image.src) &&
      all.findIndex(
        item => item.src === image.src
      ) === index
  );

  if (!uniqueImages.length) return null;

  return (
    <PageSection
      id="project-gallery"
      labelledBy="project-gallery-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="project-gallery-heading"
          eyebrow="PROJECT VISUALS"
          title="Explore the"
          accent="visual direction."
          description="Supporting imagery and project references."
        />

        <div className={styles.gallery}>
          {uniqueImages.map(image => (
            <div
              key={image.src}
              data-internal-reveal
            >
              <CaseStudyImage image={image} />
            </div>
          ))}
        </div>
      </PageReveal>
    </PageSection>
  );
}