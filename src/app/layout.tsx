import { rootMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";
import { Suspense } from "react";

import {
  headingFont,
  bodyFont,
  monoFont,
} from "@/config/fonts";

import Providers from "@/components/providers/Providers";

import "./globals.css";

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={[
          headingFont.variable,
          bodyFont.variable,
          monoFont.variable,
          "antialiased",
        ].join(" ")}
      >
        <Suspense fallback={children}>
          <Providers>
            {children}
          </Providers>
        </Suspense>
      </body>
    </html>
  );
}

