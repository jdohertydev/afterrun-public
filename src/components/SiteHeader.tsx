"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

const navLinks = [
  { href: "/events/demo", label: "Demo" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/support", label: "Support" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Link
        className={styles.logoLink}
        href="/"
        aria-label="AfterRun Race Timing home"
        onClick={() => setIsMenuOpen(false)}
      >
        <Image
          className={styles.logo}
          src="/images/after-run-logo.png"
          alt="AfterRun Race Timing"
          width={1052}
          height={238}
          priority
        />
      </Link>
      <nav className={styles.desktopNav} aria-label="Primary navigation">
        {navLinks.map((link) => (
          <Link
            href={link.href}
            key={link.href}
            className={pathname === link.href ? styles.active : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <button
        className={styles.menuButton}
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-controls="site-mobile-navigation"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((current) => !current)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <nav
        className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ""}`}
        id="site-mobile-navigation"
        aria-label="Primary navigation"
      >
        {navLinks.map((link) => (
          <Link
            href={link.href}
            key={link.href}
            className={pathname === link.href ? styles.active : undefined}
            onClick={() => setIsMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
