import {
  Code2,
  Zap,
  Smartphone,
} from "lucide-react";

import ShopifyIcon from "@/icons/ShopifyIcon";
import EbayBagIcon from "@/icons/EbayBagIcon";

import type {
  HeroBadgeIcon as BadgeIconType
} from "@/types/hero";

interface HeroBadgeIconProps {
  icon: BadgeIconType;
  className?: string;
}

export default function HeroBadgeIcon({
  icon,
  className,
}: HeroBadgeIconProps) {
  const iconProps = {
    width: 18,
    height: 18,
    strokeWidth: 1.7,
    className,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "shopify":
      return <ShopifyIcon {...iconProps} />;

    case "ebay":
      return <EbayBagIcon size={16} className={className} />;

    case "code":
      return <Code2 {...iconProps} />;

    case "speed":
      return <Zap {...iconProps} />;

    case "mobile":
      return <Smartphone {...iconProps} />;

    default:
      return null;
  }
}
