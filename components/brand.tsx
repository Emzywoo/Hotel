import Link from "next/link";

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" onClick={onClick}>
      <svg width="41" height="41" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 2c16.57 0 30 13.43 30 30S48.57 62 32 62 2 48.57 2 32 15.43 2 32 2Z" stroke="currentColor"/>
        <path d="M40 22c-3-7-16-6-16 2 0 9 17 5 17 15 0 9-16 11-19 2M18 32h28" stroke="currentColor" strokeWidth="1.6"/>
      </svg>
      <span className="brand-type">
        <span>SANTS</span>{" "}
        <small>HOTEL</small>
      </span>
    </Link>
  );
}
