import {
  ShoppingBag,
  Code2,
  MonitorSmartphone,
  Gauge,
} from "lucide-react";

import type { ServiceIcon } from "@/types/services";

import styles from "./service-card.module.css";

const serviceIcons = {
  store: ShoppingBag,
  code: Code2,
  responsive: MonitorSmartphone,
  performance: Gauge,
} satisfies Record<ServiceIcon, typeof ShoppingBag>;

interface ServiceCardIconProps {
  icon: ServiceIcon;
}

export default function ServiceCardIcon({
  icon,
}: ServiceCardIconProps) {
  const Icon = serviceIcons[icon];

  return (
    <span
      className={styles.serviceIcon}
      aria-hidden="true"
    >
      <Icon size={24} strokeWidth={1.5} />
    </span>
  );
}
