import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  footerContent as content,
} from "@/content/footer";

import BackToTop from "./components/BackToTop";
import FooterMotion from "./components/FooterMotion";

import styles from "./footer.module.css";

export default function Footer() {
  return (
    <FooterMotion>
      <div className={styles.container}>
        <div
          className={styles.top}
          data-footer-reveal
        >
          <div className={styles.brand}>
            <Link
              href="/"
              className={styles.logo}
              aria-label="Yousaf Abbas homepage"
            >
              YA<span>.</span>
            </Link>

            <p className={styles.description}>
              {content.description}
            </p>
          </div>

          <BackToTop />
        </div>

        <div
          className={styles.navigation}
          data-footer-reveal
        >
          <nav
            className={styles.linkGroup}
            aria-label="Footer navigation"
          >
            <p className={styles.label}>
              EXPLORE
            </p>

            <ul className={styles.links}>
              {content.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            className={styles.linkGroup}
            aria-label="Social profiles"
          >
            <p className={styles.label}>
              CONNECT
            </p>

            <ul className={styles.links}>
              {content.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.label}

                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          className={styles.wordmarkStage}
          aria-hidden="true"
        >
          <div className={styles.wordmarkGlow} />

          <div
            className={styles.wordmark}
            data-footer-reveal
          >
            YA<span>.</span>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            &copy; {content.copyrightYear}{" "}
            {content.name}.
          </p>

          <p>{content.signature}</p>
        </div>
      </div>
    </FooterMotion>
  );
}
