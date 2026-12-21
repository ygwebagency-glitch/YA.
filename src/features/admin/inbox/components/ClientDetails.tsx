import { UserRound } from "lucide-react";

import type {
  InboxClient,
} from "@/types/backend/inbox";

import styles from "../inbox.module.css";

export function ClientDetails({
  client,
}: {
  client: InboxClient | null;
}) {
  return (
    <details className={styles.clientDetails}>
      <summary>
        <UserRound size={17} />
        Client information
      </summary>

      {client ? (
        <dl>
          <dt>Name</dt>
          <dd>{client.name}</dd>

          <dt>Email</dt>
          <dd>{client.email}</dd>

          <dt>Company</dt>
          <dd>{client.company ?? "Not provided"}</dd>

          <dt>Phone</dt>
          <dd>{client.phone ?? "Not provided"}</dd>
        </dl>
      ) : (
        <p>No client selected.</p>
      )}
    </details>
  );
}