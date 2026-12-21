import {
  getHomepageTestimonials,
} from "@/content/testimonials";

import TestimonialSpotlight from "./components/TestimonialSpotlight";
import TestimonialsMotion from "./components/TestimonialsMotion";

import styles from "./testimonials.module.css";

export default function Testimonials() {
  const published = getHomepageTestimonials();

  const items = published;

  if (!items.length) return null;

  return (
    <TestimonialsMotion>
      <div className={styles.container}>
        <header
          className={styles.heading}
          data-testimonials-reveal
        >
          <p className={styles.eyebrow}>
            <span />
            06 / CLIENT EXPERIENCES
          </p>

          <h2 id="testimonials-heading">
            Built on <span>trust.</span>
          </h2>

          <p className={styles.introduction}>
            Only genuine, approved client feedback is shown here.
          </p>
        </header>

        <TestimonialSpotlight
          items={items}
          preview={false}
        />
      </div>
    </TestimonialsMotion>
  );
}
