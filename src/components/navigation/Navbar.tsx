"use client";

import { useNavbarScroll } from "@/hooks/useNavbarScroll";
import { useNavbarEntrance } from "@/hooks/useNavbarEntrance";

import NavbarLogo from "./NavbarLogo";
import DesktopNavigation from "./DesktopNavigation";
import NavbarCTA from "./NavbarCTA";
import MobileNavigation from "./MobileNavigation";

import styles from "./navbar.module.css";

export default function Navbar() {
  const headerRef = useNavbarScroll();

  useNavbarEntrance(headerRef);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      data-navbar
    >
      <div
        className={styles.navbar}
        data-navbar-inner
      >
        <NavbarLogo />

        <DesktopNavigation />

        <div
          className={styles.desktopActions}
        >
          <NavbarCTA />
        </div>

        <div
          className={styles.mobileActions}
        >
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}