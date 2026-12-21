interface EbayBagIconProps {
  size?: number;
  className?: string;
}

/** Lightweight transparent eBay-style shopping bag mark for technology cards. */
export default function EbayBagIcon({
  size = 24,
  className,
}: EbayBagIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <path
        d="M8 8V6.8a4 4 0 0 1 8 0V8"
        stroke="#A7B0B0"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M6.3 7.8h2.1v13H6.3a1.1 1.1 0 0 1-1.1-1.1V8.9a1.1 1.1 0 0 1 1.1-1.1Z" fill="#E53238" />
      <path d="M8.4 7.8h3.4v13H8.4z" fill="#0064D2" />
      <path d="M11.8 7.8h3.4v13h-3.4z" fill="#F5AF02" />
      <path d="M15.2 7.8h2.5a1.1 1.1 0 0 1 1.1 1.1v10.8a1.1 1.1 0 0 1-1.1 1.1h-2.5v-13Z" fill="#86B817" />
    </svg>
  );
}
