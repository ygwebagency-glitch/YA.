"use client";

import { useState } from "react";

import {
  Plus,
  Database,
  Search,
  FolderKanban,
  ShieldCheck,
} from "lucide-react";

import type {
  ProjectFilter,
} from "@/types/backend/projects";

import {
  getUnavailableProjects,
  projectFilters,
} from "./projects.data";

import {
  filterProjects,
} from "./projects.utils";

import {
  ProjectStats,
} from "./components/ProjectStats";

import {
  ProjectCard,
} from "./components/ProjectCard";

import {
  ProjectDetails,
} from "./components/ProjectDetails";

import styles from "./projects.module.css";

export function AdminProjects() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] =
    useState<ProjectFilter>("all");

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const snapshot = getUnavailableProjects();

  const projects = filterProjects(
    snapshot.projects,
    query,
    filter
  );

  const selected = projects.find(
    project => project.id === selectedId
  ) ?? null;

  return (
    <div className={styles.module}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>
            PROJECT WORKSPACE
          </span>

          <h1>Projects</h1>

          <p>
            Manage every project from
            proposal to successful delivery.
          </p>
        </div>

        <button
          type="button"
          className={styles.primaryButton}
          disabled
          title="Available after secure integration"
        >
          <Plus size={18} aria-hidden="true" />
          New project
        </button>
      </header>

      <div className={styles.notice} role="status">
        <Database size={20} aria-hidden="true" />

        <div>
          <strong>Database connection pending</strong>

          <p>
            Live project records and management
            actions require secure backend integration.
          </p>
        </div>
      </div>

      <ProjectStats snapshot={snapshot} />

      <div className={styles.workspace}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>Project portfolio</h2>
            <p>Track your professional engagements.</p>
          </div>

          <div className={styles.tools}>
            <label className={styles.search}>
              <Search size={18} aria-hidden="true" />

              <input
                aria-label="Search projects"
                placeholder="Search projects or clients..."
                maxLength={200}
                value={query}
                onChange={event =>
                  setQuery(event.target.value)
                }
              />
            </label>

            <div className={styles.filters}>
              {projectFilters.map(item => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={filter === item.value}
                  className={
                    filter === item.value
                      ? styles.filterActive
                      : styles.filter
                  }
                  onClick={() => setFilter(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {!snapshot.available ? (
            <div className={styles.empty}>
              <FolderKanban
                size={38}
                aria-hidden="true"
              />

              <h3>Project portfolio unavailable</h3>

              <p>
                Actual project records will appear
                after secure database integration.
              </p>
            </div>
          ) : projects.length === 0 ? (
            <div className={styles.empty}>
              <FolderKanban
                size={38}
                aria-hidden="true"
              />

              <h3>No matching projects</h3>

              <p>
                Try another search or status filter.
              </p>
            </div>
          ) : (
            <div className={styles.projectGrid}>
              {projects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  selected={selectedId === project.id}
                  onSelect={setSelectedId}
                />
              ))}
            </div>
          )}
        </section>

        <ProjectDetails project={selected} />
      </div>

      <footer className={styles.footer}>
        <ShieldCheck
          size={16}
          aria-hidden="true"
        />

        Private workspace. Project records
        require authorized access.
      </footer>
    </div>
  );
}