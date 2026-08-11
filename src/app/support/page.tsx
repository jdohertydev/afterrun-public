import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "../page.module.css";

export default function SupportPage() {
  return (
    <main className={`${styles.page} ${styles.readablePage}`}>
      <SiteHeader />

      <section
        className={`${styles.demoHero} ${styles.readableHero}`}
        aria-labelledby="support-title"
      >
        <div className={styles.readableBlock}>
          <h1 id="support-title">AfterRun support</h1>
          <p className={styles.summary}>
            AfterRun helps organisers prepare simple private results for
            informal running events.
          </p>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="runner-types"
      >
        <h2 id="runner-types">Timed And Untimed Runners</h2>
        <p>
          Timed runners opt in for a specific event, connect with Strava,
          record normally on their own watch or phone, and let the activity sync
          to Strava before the event deadline.
        </p>
        <p>
          Untimed runners can join socially without connecting Strava and
          without appearing in results.
        </p>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="results"
      >
        <h2 id="results">Delayed Private Results</h2>
        <p>
          AfterRun checks later after the deadline. Results are delayed and
          private/review-first, not live timing and not public results.
        </p>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="demo-boundary"
      >
        <h2 id="demo-boundary">Portfolio Demo Boundary</h2>
        <p>
          This public repository demonstrates the AfterRun product workflow and
          privacy design. It does not publish a live support inbox, private
          event links, organiser administration tools, or production account
          support.
        </p>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="private-activity"
      >
        <h2 id="private-activity">If An Activity Is Private Or Not Matched</h2>
        <p>
          Automatic matching needs an event activity to be visible enough for
          the app to read it with the runner&apos;s event-specific consent.
          Private activities are not treated as automatic matches.
        </p>
        <p>
          A missing or unmatched result may need private organiser review
          later.
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
