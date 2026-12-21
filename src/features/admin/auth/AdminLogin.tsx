import Link from "next/link";

import {
  ShieldCheck,
  LockKeyhole,
  Layers3,
  ChartNoAxesCombined,
  MessagesSquare,
  ArrowUpRight,
  CircleAlert,
} from "lucide-react";

import {
  AdminLoginForm,
} from "./components/AdminLoginForm";

import styles from "./auth.module.css";

const capabilities = [
  {
    icon: Layers3,
    title: "Business management",
    description:
      "Projects, services and clients in one workspace.",
  },
  {
    icon: MessagesSquare,
    title: "Client communication",
    description:
      "A dedicated inbox for business conversations.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Business intelligence",
    description:
      "Website performance and search insights.",
  },
] as const;

export function AdminLogin({
  previewAvailable,
}: {
  previewAvailable: boolean;
}) {
  return (
    <main className={styles.loginPage}>
      <section
        className={styles.brandPanel}
        aria-label="YA. Studio introduction"
      >
        <div className={styles.brand}>
          <strong>YA.</strong>
          <span>Studio</span>
        </div>

        <div
          className={styles.artwork}
          aria-hidden="true"
        >
          <div className={styles.orbitOuter} />
          <div className={styles.orbitInner} />

          <div className={styles.artworkCore}>
            <span>YA.</span>
          </div>
        </div>

        <div className={styles.brandContent}>
          <p className={styles.eyebrow}>
            THE BUSINESS WORKSPACE
          </p>

          <h2>
            Built for clarity.
            <br />
            <span>Designed for control.</span>
          </h2>

          <p className={styles.brandDescription}>
            One dedicated environment for managing
            your digital business.
          </p>

          <div className={styles.capabilities}>
            {capabilities.map(item => {
              const Icon = item.icon;

              return (
                <div key={item.title}>
                  <span className={styles.capabilityIcon}>
                    <Icon size={20} />
                  </span>

                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <footer className={styles.brandFooter}>
          <span>YA. Studio</span>
          <span>Midnight Copper Edition</span>
        </footer>
      </section>

      <section className={styles.loginPanel}>
        <header className={styles.loginTop}>
          <div className={styles.mobileBrand}>
            YA. Studio
          </div>

          <span>
            <ShieldCheck size={16} />
            Private workspace
          </span>
        </header>

        <div className={styles.loginContent}>
          <div className={styles.loginIcon}>
            <LockKeyhole
              size={32}
              strokeWidth={1.5}
            />
          </div>

          <p className={styles.eyebrow}>
            AUTHORIZED ACCESS
          </p>

          <h1>Welcome back.</h1>

          <p className={styles.subtitle}>
            Sign in to manage your digital business.
          </p>

          <div className={styles.setupNotice}>
            <CircleAlert size={17} />

            <p>
              Authentication is under development.
              Use dummy values only to preview the form.
            </p>
          </div>

          <AdminLoginForm />

          {previewAvailable && (
            <Link
              href="/admin/preview"
              className={styles.previewLink}
            >
              Open development dashboard
              <ArrowUpRight size={16} />
            </Link>
          )}
        </div>

        <footer className={styles.loginFooter}>
          <ShieldCheck size={15} />
          <span>Authorized personnel only</span>
        </footer>
      </section>
    </main>
  );
}