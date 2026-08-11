import Link from "next/link";
import styles from "./SiteFooter.module.css";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/events/demo", label: "Demo" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/support", label: "Support" },
  { href: "/data-deletion", label: "Data deletion" },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brandBlock}>
        <p className={styles.brand}>AfterRun Race Timing</p>
        <p className={styles.description}>
          Simple private results for informal running events.
        </p>
        <p className={styles.standaloneNote}>
          This public repository demonstrates the AfterRun product workflow and
          is not a live production service or part of Strava.
        </p>
      </div>

      <nav className={styles.links} aria-label="Footer navigation">
        {footerLinks.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className={styles.copyrightRow}>
        <p>&copy; 2026 AfterRun Race Timing. All rights reserved.</p>
      </div>
    </footer>
  );
}
