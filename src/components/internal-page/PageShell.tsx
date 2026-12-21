import type { ReactNode } from "react";

import styles from "./internal-page.module.css";

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export default function PageShell({
  children,
  className,
}: PageShellProps) {
  return (
    <main
      className={[
        styles.shell,
        className,
      ].filter(Boolean).join(" ")}
      data-internal-page
    >
      {children}
    </main>
  );
}