import { Database, ArrowUpRight } from "lucide-react";

import type {
  AdminNavigationItem,
} from "@/types/backend/admin";

import { adminIcons } from "../admin-icons";
import styles from "../admin.module.css";

export function AdminModulePlaceholder({
  item,
}: {
  item: AdminNavigationItem;
}) {
  const Icon = adminIcons[item.id];

  return (
    <section className={styles.placeholder}>
      <div className={styles.moduleIcon}>
        <Icon size={30} strokeWidth={1.5} />
      </div>

      <p className={styles.eyebrow}>
        YA. STUDIO / {item.label}
      </p>

      <h1>{item.label}</h1>
      <p>{item.description}</p>

      <div className={styles.connectionNotice}>
        <Database size={19} />

        <div>
          <strong>Awaiting module integration</strong>
          <small>
            This workspace is ready for the next
            development stage.
          </small>
        </div>

        <ArrowUpRight size={17} />
      </div>
    </section>
  );
}