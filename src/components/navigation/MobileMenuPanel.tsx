import NavbarLogo from "./NavbarLogo";
import MobileMenuButton from "./MobileMenuButton";
import MobileMenuLinks from "./MobileMenuLinks";
import MobileMenuFooter from "./MobileMenuFooter";

import styles from "./mobile-navigation.module.css";

interface MobileMenuPanelProps {
  onClose: () => void;
  onNavigate: () => void;
}

export default function MobileMenuPanel({
  onClose,
  onNavigate,
}: MobileMenuPanelProps) {
  return (
    <div
      className={styles.menuPanel}
      data-mobile-menu-panel
      data-lenis-prevent
    >
      <div
        className={styles.menuHeader}
        data-mobile-menu-header
      >
        <NavbarLogo
          onNavigate={onNavigate}
        />

        <MobileMenuButton
          open={true}
          onClick={onClose}
        />
      </div>

      <MobileMenuLinks
        onNavigate={onNavigate}
      />

      <MobileMenuFooter
        onNavigate={onNavigate}
      />
    </div>
  );
}