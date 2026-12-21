import {
  ClipboardList,
} from "lucide-react";

import type {
  ProjectBriefData,
} from "@/types/contact-page";

import styles from "../contact-page.module.css";

export default function BriefSummary({
  data,
}: {
  data: ProjectBriefData;
}) {
  const rows = [
    {
      label: "Service",
      value: data.service,
    },
    {
      label: "Budget",
      value: data.budget,
    },
    {
      label: "Timeline",
      value: data.timeline,
    },
    {
      label: "Store / listing URL",
      value: data.website,
    },
  ];

  return (
    <aside className={styles.summary}>
      <div className={styles.summaryHeading}>
        <ClipboardList
          size={24}
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <h3>Project preview</h3>
      </div>

      <dl>
        {rows.map(item => (
          <div key={item.label}>
            <dt>{item.label}</dt>

            <dd>
              {item.value || "Not selected"}
            </dd>
          </div>
        ))}
      </dl>

      {data.requirements.trim() && (
        <div className={styles.summaryRequirements}>
          <span>REQUIREMENTS</span>

          <p>{data.requirements}</p>
        </div>
      )}

      <p className={styles.note}>
        Your preferences help define the
        project scope. Final pricing and
        delivery dates require agreement.
      </p>
    </aside>
  );
}
