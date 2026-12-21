warning: in the working copy of 'src/features/hero/HeroBadgeIcon.tsx', LF will be replaced by CRLF the next time Git touches it
[1mdiff --git "a/C:\\Users\\Pak\\AppData\\Local\\Temp\\HeroBadgeIcon.remote.tsx" b/src/features/hero/HeroBadgeIcon.tsx[m
[1mindex cd2456a..1b472e4 100644[m
[1m--- "a/C:\\Users\\Pak\\AppData\\Local\\Temp\\HeroBadgeIcon.remote.tsx"[m
[1m+++ b/src/features/hero/HeroBadgeIcon.tsx[m
[36m@@ -1,14 +1,15 @@[m
[31m-import {[m
[32m+[m[32m﻿import {[m
   Code2,[m
[31m-  TrendingUp,[m
   Zap,[m
   Smartphone,[m
 } from "lucide-react";[m
 [m
 import ShopifyIcon from "@/icons/ShopifyIcon";[m
[32m+[m[32mimport EbayBagIcon from "@/icons/EbayBagIcon";[m
 [m
[31m-import type { HeroBadgeIcon as BadgeIconType }[m
[31m-  from "@/types/hero";[m
[32m+[m[32mimport type {[m
[32m+[m[32m  HeroBadgeIcon as BadgeIconType[m
[32m+[m[32m} from "@/types/hero";[m
 [m
 interface HeroBadgeIconProps {[m
   icon: BadgeIconType;[m
[36m@@ -31,12 +32,12 @@[m [mexport default function HeroBadgeIcon({[m
     case "shopify":[m
       return <ShopifyIcon {...iconProps} />;[m
 [m
[32m+[m[32m    case "ebay":[m
[32m+[m[32m      return <EbayBagIcon size={16} className={className} />;[m
[32m+[m
     case "code":[m
       return <Code2 {...iconProps} />;[m
 [m
[31m-    case "conversion":[m
[31m-      return <TrendingUp {...iconProps} />;[m
[31m-[m
     case "speed":[m
       return <Zap {...iconProps} />;[m
 [m
