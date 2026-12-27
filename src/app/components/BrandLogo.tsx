import Link from "next/link";

type BrandLogoProps = {
  footer?: boolean;
};

export default function BrandLogo({ footer = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`brand-logo ${footer ? "brand-logo-footer" : ""}`}
      aria-label="Digital Consultancies home"
    >
      <span className="brand-symbol" aria-hidden="true">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13 13H29C40.6 13 49 21.1 49 32C49 42.9 40.6 51 29 51H13V13Z"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M51 23C47.2 17.1 41.1 13.5 33.8 13"
            stroke="#A9A0BC"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M51 41C47.2 46.9 41.1 50.5 33.8 51"
            stroke="#A9A0BC"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="32" r="3.5" fill="#A9A0BC" />
        </svg>
      </span>

      <span className="brand-wordmark">
        <span className="brand-title">
          <span className="brand-initial">𝓓</span>
          <span className="brand-rest">igital</span>
        </span>

        <span className="brand-subtitle">
          <span className="brand-initial">𝓒</span>
          <span className="brand-rest">onsultancies</span>
        </span>
      </span>
    </Link>
  );
}