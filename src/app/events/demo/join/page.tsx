import Link from "next/link";
import styles from "./page.module.css";

const event = {
  name: "AfterRun Sample 5K",
  date: "14 June 2026",
  scheduledStart: "09:00",
  expectedDistance: "5 km",
  uploadDeadline: "13:00",
};

const reassuranceItems = [
  "Record normally with your own watch or phone.",
  "Let the activity sync to Strava before the upload deadline.",
  "AfterRun checks later; results are not live.",
  "Untimed runners do not need to connect with Strava.",
];

export default function DemoJoinPage() {
  return (
    <main className={styles.page}>
      <section className={styles.header} aria-labelledby="demo-join-title">
        <div>
          <p className={styles.eyebrow}>Sample runner journey</p>
          <h1 id="demo-join-title">{event.name}</h1>
          <p>
            This sample page shows how a timed runner could opt in for private
            results. It does not connect with Strava, create a runner, or store
            data.
          </p>
        </div>
        <div className={styles.headerActions}>
          <Link className={styles.backLink} href="/events/demo">
            Demo overview
          </Link>
        </div>
      </section>

      <section className={styles.panel} aria-labelledby="sample-event">
        <h2 id="sample-event">Event</h2>
        <dl className={styles.metaList}>
          <div>
            <dt>Name</dt>
            <dd>{event.name}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{event.date}</dd>
          </div>
          <div>
            <dt>Scheduled start</dt>
            <dd>{event.scheduledStart}</dd>
          </div>
          <div>
            <dt>Expected distance</dt>
            <dd>{event.expectedDistance}</dd>
          </div>
          <div>
            <dt>Upload deadline</dt>
            <dd>{event.uploadDeadline}</dd>
          </div>
        </dl>
      </section>

      <section className={styles.panel} aria-labelledby="sample-sign-up">
        <div>
          <h2 id="sample-sign-up">Timed runner sign-up</h2>
          <p className={styles.panelIntro}>
            This is a sample only. Sign-up is not enabled on this demo page.
          </p>
        </div>

        <form className={styles.demoForm} aria-label="Demo timed runner sign-up">
          <div className={styles.formGrid}>
            <label>
              <span>First name</span>
              <input type="text" placeholder="Amara" disabled />
            </label>
            <label>
              <span>Last name</span>
              <input type="text" placeholder="Patel" disabled />
            </label>
          </div>

          <label className={styles.consentLine}>
            <input type="checkbox" disabled />
            <span>
              I agree that AfterRun may check my Strava activities after the
              upload deadline to find a matching activity for this event only,
              and use the minimal result time for private event results.
            </span>
          </label>

          <button className={styles.primaryButton} type="button" disabled>
            Connect with Strava
          </button>
          <p className={styles.panelIntro}>
            This disabled sample button does not start Strava OAuth or connect
            with Strava.
          </p>
        </form>
      </section>

      <section className={styles.panel} aria-labelledby="sample-checks">
        <h2 id="sample-checks">What AfterRun checks</h2>
        <p className={styles.panelIntro}>
          AfterRun only checks for a matching Strava activity for this event. It
          does not publish your Strava activity, map, GPS trace, heart rate,
          cadence, or full activity details.
        </p>
        <p className={styles.panelIntro}>
          For automatic matching, your event activity needs to be visible to
          Followers or Everyone on Strava. Activities set to Only You are not
          matched automatically in this demo flow.
        </p>
        <p className={styles.panelIntro}>
          Results are private-first and reviewed later. They are not live.
        </p>
      </section>

      <section className={styles.panel} aria-labelledby="sample-next">
        <h2 id="sample-next">What happens next</h2>
        <ol className={styles.nextList}>
          <li>You connect with Strava for this event.</li>
          <li>You record the run normally with your own watch or phone.</li>
          <li>
            AfterRun checks later after the upload deadline and prepares private
            results for review.
          </li>
        </ol>
        <p className={styles.panelIntro}>
          You can ask the organiser to remove your timed entry or delete your
          AfterRun-held event data.
        </p>
      </section>

      <section className={styles.panel} aria-labelledby="sample-reassurance">
        <h2 id="sample-reassurance">Good to know</h2>
        <ul className={styles.reassuranceList}>
          {reassuranceItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={styles.panel} aria-labelledby="sample-result-view">
        <h2 id="sample-result-view">See the sample result view</h2>
        <p className={styles.panelIntro}>
          After the upload deadline and review, matched timed runners can appear
          in a private result view.
        </p>
        <Link className={styles.backLink} href="/events/demo/results">
          View sample private results
        </Link>
      </section>
    </main>
  );
}
