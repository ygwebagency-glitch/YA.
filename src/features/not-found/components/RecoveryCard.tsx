import Link from "next/link";

import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CircleHelp,
  Code2,
  House,
  Layers,
  Mail,
  MessageSquare,
  Route,
  UserRound,
} from "lucide-react";

import type {
  RecoveryDestination,
} from "@/types/not-found";

import styles from "../not-found.module.css";

const icons = {
  home: House,
  user: UserRound,
  services: Layers,
  work: BriefcaseBusiness,
  skills: Code2,
  process: Route,
  testimonials: MessageSquare,
  faq: CircleHelp,
  blog: BookOpen,
  contact: Mail,
};

export default function RecoveryCard({
  destination,
}: {
  destination: RecoveryDestination;
}) {
  const Icon = icons[destination.icon];

  return (
    <Link
      href={destination.href}
      className={styles.recoveryCard}
    >
      <span className={styles.cardIcon}>
        <Icon
          size={22}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </span>

      <span className={styles.cardContent}>
        <strong>{destination.title}</strong>

        <span>{destination.description}</span>
      </span>

      <ArrowUpRight
        className={styles.cardArrow}
        size={18}
        aria-hidden="true"
      />
    </Link>
  );
}