"use client";

import {
  Send,
  LockKeyhole,
  MessageSquare,
  StickyNote,
} from "lucide-react";

import styles from "../inbox.module.css";

export function ReplyComposer() {
  return (
    <section
      className={styles.composer}
      aria-label="Reply composer"
    >
      <div className={styles.composerModes}>
        <button type="button" disabled>
          <MessageSquare size={15} />
          Reply
        </button>

        <button type="button" disabled>
          <StickyNote size={15} />
          Internal note
        </button>
      </div>

      <textarea
        disabled
        rows={4}
        aria-label="Write a reply"
        placeholder="Reply composer will be enabled after messaging integration."
      />

      <div className={styles.composerFooter}>
        <span>
          <LockKeyhole size={14} />
          Messaging service unavailable
        </span>

        <button
          type="button"
          className={styles.sendButton}
          disabled
        >
          Send reply
          <Send size={16} />
        </button>
      </div>
    </section>
  );
}