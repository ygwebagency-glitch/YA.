import {
  MessagesSquare,
  Mail,
  CircleCheck,
} from "lucide-react";

import type {
  InboxSnapshot,
} from "@/types/backend/inbox";

import styles from "../inbox.module.css";

export function InboxStats({
  snapshot,
}: {
  snapshot: InboxSnapshot;
}) {
  const metrics = [
    {
      label: "All conversations",
      value: snapshot.totalConversations,
      icon: MessagesSquare,
    },
    {
      label: "Unread messages",
      value: snapshot.unreadMessages,
      icon: Mail,
    },
    {
      label: "Resolved conversations",
      value: snapshot.resolvedConversations,
      icon: CircleCheck,
    },
  ];

  return (
    <section
      className={styles.stats}
      aria-label="Inbox statistics"
    >
      {metrics.map(metric => {
        const Icon = metric.icon;

        return (
          <article
            key={metric.label}
            className={styles.statCard}
          >
            <span className={styles.statIcon}>
              <Icon size={21} />
            </span>

            <div>
              <p>{metric.label}</p>

              <strong>
                {metric.value === null
                  ? "\u2014"
                  : metric.value.toLocaleString("en-US")}
              </strong>

              <small>
                {snapshot.available
                  ? "Workspace data"
                  : "Not connected"}
              </small>
            </div>
          </article>
        );
      })}
    </section>
  );
}