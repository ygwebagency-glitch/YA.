
import Link from "next/link";

import { Mail } from "lucide-react";

import { socialLinks } from "@/config/social";
import { navigationCTA } from "@/config/navigation";

import GithubIcon from "@/icons/GithubIcon";
import LinkedinIcon from "@/icons/LinkedinIcon";
import ArrowUpRightIcon from "@/icons/ArrowUpRightIcon";

import styles from "./mobile-navigation.module.css";

const socialIcons = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  email: Mail,
};

interface MobileMenuFooterProps {
  onNavigate: () => void;
}

export default function MobileMenuFooter({
  onNavigate,
}: MobileMenuFooterProps) {
  return (
    <div
      className={styles.menuFooter}
      data-mobile-menu-footer
    >
      <Link
        href={navigationCTA.href}
        className={styles.hireButton}
        onClick={onNavigate}
      >
        <span>{navigationCTA.label}</span>

        <ArrowUpRightIcon
          className={styles.hireIcon}
        />
      </Link>

      <div className={styles.socialLinks}>
        {socialLinks.map((social) => {
          const Icon = socialIcons[social.id];

          const external =
            social.href.startsWith("https://");

          return (
            <a
              key={social.id}
              href={social.href}
              className={styles.socialLink}
              aria-label={social.label}
              title={social.label}
              target={
                external ? "_blank" : undefined
              }
              rel={
                external
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              <Icon
                width={17}
                height={17}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>

      <div className={styles.availability}>
        <span
          className={styles.availabilityDot}
          aria-hidden="true"
        />

        <span>
          Available for new projects
        </span>
      </div>
    </div>
  );
}
