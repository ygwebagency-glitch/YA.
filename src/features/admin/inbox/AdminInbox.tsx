"use client";

import { useMemo, useState } from "react";
import { Database, MessageSquare } from "lucide-react";

import type {
  InboxFilter,
} from "@/types/backend/inbox";

import {
  ModuleHeader,
  StatusPill,
} from "../shared";

import { getUnavailableInbox } from "./inbox.data";
import { filterConversations } from "./inbox.utils";

import { InboxStats } from "./components/InboxStats";
import { ConversationList } from "./components/ConversationList";
import { MessageHistory } from "./components/MessageHistory";
import { ReplyComposer } from "./components/ReplyComposer";
import { ClientDetails } from "./components/ClientDetails";

import styles from "./inbox.module.css";

export function AdminInbox() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] =
    useState<InboxFilter>("all");

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const snapshot = useMemo(
    () => getUnavailableInbox(),
    []
  );

  const conversations = useMemo(
    () => filterConversations(
      snapshot.conversations,
      query,
      filter
    ),
    [snapshot, query, filter]
  );

  const selected =
    conversations.find(
      item => item.id === selectedId
    ) ?? null;

  return (
    <div className={styles.inbox}>
      <ModuleHeader
        eyebrow="YA. STUDIO / CLIENT COMMUNICATION"
        title="Client inbox"
        description="Manage inquiries, client conversations and business relationships in one place."
        actions={
          <StatusPill
            label="Connection pending"
            tone="warning"
          />
        }
      />

      <InboxStats snapshot={snapshot} />

      <div className={styles.connection}>
        <Database size={20} />

        <div>
          <strong>Messaging setup in progress</strong>

          <p>
            Real client conversations and message
            delivery will become available after
            backend integration.
          </p>
        </div>
      </div>

      <div className={styles.workspace}>
        <ConversationList
          available={snapshot.available}
          conversations={conversations}
          query={query}
          filter={filter}
          selectedId={selected?.id ?? null}
          onQueryChange={setQuery}
          onFilterChange={setFilter}
          onSelect={setSelectedId}
        />

        <section className={styles.conversation}>
          <header className={styles.conversationHeader}>
            <MessageSquare size={21} />

            <div>
              <h2>
                {selected?.subject ?? "Conversation"}
              </h2>

              <p>
                {selected?.client.name ??
                  "No conversation selected"}
              </p>
            </div>
          </header>

          <ClientDetails
            client={selected?.client ?? null}
          />

          <MessageHistory
            messages={[]}
            available={false}
          />

          <ReplyComposer />
        </section>
      </div>

      <footer className={styles.footer}>
        <span>YA. Studio / Client communication</span>
        <span>Message timestamps: PKT / UTC+5</span>
      </footer>
    </div>
  );
}