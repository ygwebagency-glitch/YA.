"use client";

import Link from "next/link";
import { CircleAlert } from "lucide-react";

import styles from "@/features/admin/auth/states.module.css";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className={styles.state}>
      <section className={styles.panel}>
        <div className={styles.logo}>YA.</div>

        <CircleAlert
          size={30}
          color="#E8845C"
          aria-hidden="true"
        />

        <h1>Workspace interrupted</h1>

        <p>
          Something prevented the workspace from
          loading. Try again or return to the
          sign-in page.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={reset}
          >
            Try again
          </button>

          <Link href="/admin/login">
            Return to sign-in
          </Link>
        </div>
      </section>
    </main>
  );
}