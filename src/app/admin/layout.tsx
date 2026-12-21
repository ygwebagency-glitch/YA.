import type { Metadata } from "next";
import type { ReactNode } from "react";

import styles from "./admin-layout.module.css";

export const metadata: Metadata = {
  title: {
    absolute: "YA. Studio | Private Workspace",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div
      className={styles.adminRoot}
      data-ya-admin-root
    >
      {children}
    </div>
  );
}