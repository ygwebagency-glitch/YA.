import {
  Suspense,
  type ReactNode,
} from "react";

import PageTransition from
  "@/components/motion/PageTransition";

interface TemplateProps {
  children: ReactNode;
}

export default function Template({
  children,
}: TemplateProps) {
  return (
    <Suspense fallback={children}>
      <PageTransition>
        {children}
      </PageTransition>
    </Suspense>
  );
}