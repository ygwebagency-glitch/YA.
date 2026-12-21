import { MessagesSquare } from "lucide-react";

import type {
  InboxMessage,
} from "@/types/backend/inbox";

import { formatInboxTime } from "../inbox.utils";
import styles from "../inbox.module.css";

export function MessageHistory({
  messages,
  available,
}: {
  messages: readonly InboxMessage[];
  available: boolean;
}) {
  return (
    <div
      className={styles.messageHistory}
      aria-label="Message history"
    >
      {messages.map(message => (
        <article
          key={message.id}
          className={styles.message}
          data-direction={message.direction}
        >
          <small className={styles.messageSender}>
            {message.direction === "INBOUND"
              ? "Client"
              : message.direction === "INTERNAL"
                ? "Internal note"
                : "YA. Studio"}
          </small>

          <p>{message.body}</p>

          <footer>
            <time dateTime={message.createdAt}>
              {formatInboxTime(message.createdAt)}
            </time>

            {message.direction === "OUTBOUND" && (
              <span>
                {message.clientReadAt
                  ? "Seen"
                  : message.deliveryStatus}
              </span>
            )}
          </footer>
        </article>
      ))}

      {!messages.length && (
        <div className={styles.emptyHistory}>
          <span className={styles.largeIcon}>
            <MessagesSquare
              size={36}
              strokeWidth={1.4}
            />
          </span>

          <h2>Every conversation matters.</h2>

          <p>
            {available
              ? "No messages to display."
              : "Your complete client message history will appear here once the messaging service is connected."}
          </p>
        </div>
      )}
    </div>
  );
}