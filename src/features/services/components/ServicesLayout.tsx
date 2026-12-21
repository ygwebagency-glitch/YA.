import type { ReactNode } from "react";
import styles from "../services-layout.module.css";

interface ServicesLayoutProps {
  navigation: ReactNode;
  children: ReactNode;
}

export default function ServicesLayout({
  navigation,
  children,
}: ServicesLayoutProps) {
  return (
    <div className={styles.layout} data-services-layout>
      <div
        className={styles.navigationColumn}
        data-services-navigation-column
      >
        {navigation}
      </div>

      <div
        className={styles.cardsColumn}
        data-services-cards-column
      >
        {children}
      </div>
    </div>
  );
}
