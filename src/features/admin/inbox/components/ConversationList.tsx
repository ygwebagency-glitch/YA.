"use client";

import {
  Search,
  Inbox,
  Database,
  X,
} from "lucide-react";

import type {
  InboxConversation,
  InboxFilter,
} from "@/types/backend/inbox";

import { inboxFilters } from "../inbox.data";

import {
  formatInboxTime,
  getClientInitials,
} from "../inbox.utils";

import styles from "../inbox.module.css";

export function ConversationList({
  available,
  conversations,
  query,
  filter,
  selectedId,
  onQueryChange,
  onFilterChange,
  onSelect,
}: {
  available: boolean;
  conversations: readonly InboxConversation[];
  query: string;
  filter: InboxFilter;
  selectedId: string | null;
  onQueryChange: (value: string) => void;
  onFilterChange: (value: InboxFilter) => void;
  onSelect: (id: string) => void;
}) {
  const EmptyIcon = available ? Inbox : Database;

  return (
    <aside className={styles.conversationList}>
      <header className={styles.listHeader}>
        <h2>Conversations</h2>

        <div className={styles.search}>
          <Search size={18} />

          <input
            value={query}
            placeholder="Search conversations..."
            aria-label="Search conversations"
            onChange={event =>
              onQueryChange(event.target.value)
            }
          />

          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onQueryChange("")}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div
          className={styles.filters}
          aria-label="Conversation filters"
        >
          {inboxFilters.map(item => (
            <button
              key={item.id}
              type="button"
              data-active={filter === item.id}
              aria-pressed={filter === item.id}
              onClick={() => onFilterChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <div className={styles.listBody}>
        {conversations.map(item => (
          <button
            key={item.id}
            type="button"
            className={styles.conversationItem}
            data-active={selectedId === item.id}
            aria-pressed={selectedId === item.id}
            onClick={() => onSelect(item.id)}
          >
            <span className={styles.avatar}>
              {getClientInitials(item.client.name)}
            </span>

            <span className={styles.itemText}>
              <strong>{item.client.name}</strong>
              <span>{item.subject}</span>
              <small>
                {formatInboxTime(item.lastMessageAt)}
              </small>
            </span>

            {item.unreadCount > 0 && (
              <span className={styles.unread}>
                {item.unreadCount}
              </span>
            )}
          </button>
        ))}

        {!conversations.length && (
          <div className={styles.emptyList}>
            <EmptyIcon size={30} />

            <strong>
              {available
                ? "No matching conversations"
                : "Inbox not connected"}
            </strong>

            <p>
              {available
                ? "Try changing your search or filter."
                : "Client conversations will appear after database integration."}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}