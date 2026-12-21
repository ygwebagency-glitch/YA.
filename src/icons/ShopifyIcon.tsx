import type { SVGProps } from "react";

export default function ShopifyIcon(
  props: SVGProps<SVGSVGElement>
) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
      aria-hidden="true"
    >
      <path
        d="M4.5 6.5L16.5 4.5L20 21L3 19L4.5 6.5Z"
        fill="#95BF47"
      />

      <path
        d="M16.5 4.5L19.2 6L22 19.8L20 21L16.5 4.5Z"
        fill="#5E8E3E"
      />

      <path
        d="M8 7C8 3.5 9.5 1.8 11.5 1.8C13.8 1.8 15 4 15 6"
        stroke="#95BF47"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M14 9.2C13.3 8.8 11.8 8.5 10.7 9.2C8.7 10.5 10 12 11.3 12.8C12.8 13.7 12.7 14.8 11.7 15.2C10.7 15.6 9.6 15.1 8.8 14.5L8.2 16.5C9.5 17.4 11.6 17.6 13 16.6C15 15.1 14.3 13 12.5 11.9C11.3 11.2 11 10.6 11.8 10.2C12.4 9.9 13 10.2 13.5 10.4L14 9.2Z"
        fill="white"
      />
    </svg>
  );
}
