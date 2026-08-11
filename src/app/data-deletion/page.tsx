import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "../page.module.css";

export default function DataDeletionPage() {
  return (
    <main className={`${styles.page} ${styles.readablePage}`}>
      <SiteHeader />

      <section
        className={`${styles.demoHero} ${styles.readableHero}`}
        aria-labelledby="deletion-title"
      >
        <div className={styles.readableBlock}>
          <h1 id="deletion-title">Data deletion requests</h1>
          <p className={styles.summary}>
            This page shows the deletion and disconnect principles behind the
            AfterRun workflow. The public repository is a portfolio demo, not a
            live service desk.
          </p>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="request"
      >
        <h2 id="request">Deletion Principle</h2>
        <p>
          In a live AfterRun service, runners should be able to request removal
          of event-specific data using enough event and runner details to
          identify the relevant records safely.
        </p>
        <p>
          This public repository demonstrates that privacy design. It does not
          publish a real support address or operate a live deletion queue.
        </p>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="revoke-strava"
      >
        <h2 id="revoke-strava">Revoking Strava Access</h2>
        <p>
          In the product design, runners can revoke AfterRun access from their
          Strava settings. A live implementation should clear stored access and
          refresh tokens when a participant-linked connection is
          deauthorised.
        </p>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="manual-review"
      >
        <h2 id="manual-review">Manual Review</h2>
        <p>
          Event admin records, participant records, and result records may need
          careful review before deletion, especially where they relate to an
          organiser&apos;s private result records.
        </p>
        <p>
          Short-lived pre-confirmation records should be scoped tightly and
          removed when they are no longer needed.
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
