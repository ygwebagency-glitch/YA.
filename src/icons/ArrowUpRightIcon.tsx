
import type { SVGProps } from "react";

export default function ArrowUpRightIcon(
  props: SVGProps<SVGSVGElement>
) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
      aria-hidden="true"
    >
      <path
        d="M6 18L18 6M7 6H18V17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
