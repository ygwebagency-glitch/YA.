import type {
  ProjectFilter,
  ProjectRecord,
} from "@/types/backend/projects";

export function filterProjects(
  projects: readonly ProjectRecord[],
  query: string,
  filter: ProjectFilter
) {
  const tokens = query.trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return projects.filter(project => {
    if (
      filter !== "all" &&
      project.status !== filter
    ) {
      return false;
    }

    const text = [
      project.title,
      project.client?.name,
      project.client?.email,
    ].filter(Boolean).join(" ").toLowerCase();

    return tokens.every(
      token => text.includes(token)
    );
  });
}

export function formatProjectDate(
  value: string | null
) {
  if (!value) return "Not scheduled";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "Unavailable";
  }

  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeZone: "Asia/Karachi",
  }).format(date);
}

export function formatProjectBudget(
  value: string | null,
  currency: string
) {
  if (value === null) return "Not specified";

  return `${currency} ${value}`;
}