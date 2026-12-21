import {
  ArrowUpRight,
  CalendarDays,
  Mail,
  MessageCircle,
} from "lucide-react";

import {
  contactCTAContent as content,
} from "@/content/contact-cta";

import ContactArtwork from "./components/ContactArtwork";
import ContactCTAMotion from "./components/ContactCTAMotion";

import styles from "./contact-cta.module.css";

export default function ContactCTA() {
  return (
    <ContactCTAMotion>
      <div className={styles.container}>
        <div className={styles.panel}>
          <ContactArtwork />

          <div className={styles.content}>
            <p
              className={styles.eyebrow}
              data-contact-cta-reveal
            >
              <span className={styles.dot} />
              {content.eyebrow}
            </p>

            <h2
              id="contact-heading"
              className={styles.heading}
              data-contact-cta-reveal
            >
              <span>{content.heading.firstLine}</span>

              <span className={styles.accent}>
                {content.heading.accent}
              </span>
            </h2>

            <p
              className={styles.description}
              data-contact-cta-reveal
            >
              {content.description}
            </p>

            <div
              className={styles.actions}
              data-contact-cta-reveal
            >
              <a
                href={content.primary.href}
                className={styles.primary}
              >
                {content.primary.label}

                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                />
              </a>

              <a
                href={content.secondary.href}
                className={styles.secondary}
              >
                <CalendarDays
                  size={18}
                  aria-hidden="true"
                />

                {content.secondary.label}
              </a>
            </div>

            <p className={styles.bookingNote}>
              Call requests are arranged by email.
            </p>

            <div
              className={styles.quickContact}
              data-contact-cta-reveal
            >
              <a href={`mailto:${content.email}`}>
                <Mail
                  size={16}
                  aria-hidden="true"
                />

                <span>Direct email</span>
              </a>

              <span
                className={styles.separator}
                aria-hidden="true"
              />

              <a
                href={content.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle
                  size={16}
                  aria-hidden="true"
                />

                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </ContactCTAMotion>
  );
}