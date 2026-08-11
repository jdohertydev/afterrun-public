import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "../page.module.css";

export default function PrivacyPage() {
  return (
    <main className={`${styles.page} ${styles.readablePage}`}>
      <SiteHeader />

      <section
        className={`${styles.demoHero} ${styles.readableHero}`}
        aria-labelledby="privacy-title"
      >
        <div className={styles.readableBlock}>
          <h1 id="privacy-title">AfterRun privacy</h1>
          <p className={styles.summary}>
            AfterRun is a lightweight results tool for informal running events
            where timing is optional. It is designed around explicit runner
            consent and minimal event-result data.
          </p>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="what-afterrun-is"
      >
        <h2 id="what-afterrun-is">What AfterRun Does</h2>
        <p>
          Timed runners opt in for a specific event, connect Strava if they want
          an optional result, record normally on their own watch or phone, and
          let the activity sync to Strava.
        </p>
        <p>
          Untimed runners can join socially without connecting Strava and
          without appearing in results.
        </p>
        <p>
          AfterRun checks later after the event deadline. It is not live timing,
          and this public repository demonstrates the workflow with sample
          pages and synthetic data.
        </p>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="strava-access"
      >
        <h2 id="strava-access">Strava Access</h2>
        <p>
          AfterRun currently requests only the Strava OAuth scope{" "}
          <code>activity:read</code>.
        </p>
        <p>
          In the product design, event activities need to be visible enough for
          the app to read them before they can be matched automatically.
          Activities set to private are not treated as automatic matches.
        </p>
        <p>
          The matching design uses sanitized Strava activity summaries
          server-side. OAuth tokens are not part of this public demo and are
          not shown in the UI.
        </p>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="data-stored"
      >
        <h2 id="data-stored">Data Stored</h2>
        <p>
          A live AfterRun service would store only the minimal event,
          participant, consent, Strava connection, and result data needed for
          the delayed-results workflow.
        </p>
        <p>
          Normal runner and organiser UI does not store or display GPS maps,
          GPS traces, streams, heart rate, cadence, power, calories, full Strava
          payloads, activity names, activity IDs, or upload IDs.
        </p>
      </section>

      <section
        className={`${styles.section} ${styles.readableSection}`}
        aria-labelledby="contact"
      >
        <h2 id="contact">Support And Deletion</h2>
        <p>
          This repository demonstrates the product workflow and privacy design
          rather than publishing a live operational support address.
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
