'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Z monogram on a violet tile with an amber play triangle (same drawing as public/brand/zoryflix-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="16" fill="#5b2db5" />
      <path d="M18 20h28v7L28 40h18v6H18v-7l18-13H18z" fill="#fff" />
      <path d="M43 11l9 5.5-9 5.5z" fill="#f0a20e" />
    </svg>
  );
}

/** Zoryflix logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Zoryflix — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Zory</span>
        <span className="mi-logo__sub">flix</span>
      </span>
    </Link>
  );
}
