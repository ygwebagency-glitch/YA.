import {
  PageShell,
  PageReveal,
} from "@/components/internal-page";

import ErrorArtwork from "./components/ErrorArtwork";
import ErrorContent from "./components/ErrorContent";
import RecoverySearch from "./components/RecoverySearch";

import styles from "./not-found.module.css";

export default function NotFoundPage() {
  return (
    <PageShell>
      <div className={styles.container}>
        <PageReveal>
          <div
            className={styles.hero}
            data-internal-reveal
          >
            <ErrorArtwork />
            <ErrorContent />
          </div>
        </PageReveal>

        <PageReveal>
          <div data-internal-reveal>
            <RecoverySearch />
          </div>
        </PageReveal>

        <p className={styles.signature}>
          YA. / DESIGNED WITH PURPOSE
        </p>
      </div>
    </PageShell>
  );
}