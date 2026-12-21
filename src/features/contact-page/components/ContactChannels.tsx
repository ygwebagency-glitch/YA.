import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

import {
  contactCTAContent,
} from "@/content/contact-cta";

import styles from "../contact-page.module.css";

export default function ContactChannels() {
  return (
    <aside className={styles.channels}>
      <p className={styles.micro}>
        DIRECT CONTACT
      </p>

      <a
        href={`mailto:${contactCTAContent.email}`}
        className={styles.channelCard}
      >
        <span className={styles.channelIcon}>
          <Mail
            size={25}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>

        <h3>Email</h3>

        <p>{contactCTAContent.email}</p>

        <span className={styles.channelAction}>
          Send an email
          <ArrowUpRight size={15} />
        </span>
      </a>

      <a
        href={contactCTAContent.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.channelCard}
      >
        <span className={styles.channelIcon}>
          <MessageCircle
            size={25}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>

        <h3>WhatsApp</h3>

        <p>Discuss your project directly.</p>

        <span className={styles.channelAction}>
          Start a conversation
          <ArrowUpRight size={15} />
        </span>
      </a>

      <div className={styles.privacyNote}>
        <ShieldCheck
          size={23}
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <p>
          Never share passwords, payment
          card details or private access
          credentials through inquiry forms.
        </p>
      </div>
    </aside>
  );
}