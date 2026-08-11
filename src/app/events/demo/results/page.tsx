import Link from "next/link";
import styles from "./page.module.css";

type DemoResultStatus = "matched" | "needs_review" | "missing";
type DemoResultSource = "strava" | "none";

type DemoResultRow = {
  position: number | null;
  runner: string;
  status: DemoResultStatus;
  source: DemoResultSource;
  time: string | null;
};

const event = {
  name: "AfterRun Sample 5K",
  date: "14 June 2026",
  scheduledStart: "09:00",
};

const resultRows: DemoResultRow[] = [
  {
    position: 1,
    runner: "Amara Patel",
    status: "matched",
    source: "strava",
    time: "22:14",
  },
  {
    position: 2,
    runner: "Noah Williams",
    status: "matched",
    source: "strava",
    time: "23:02",
  },
  {
    position: 3,
    runner: "Sofia Martinez",
    status: "matched",
    source: "strava",
    time: "23:45",
  },
  {
    position: 4,
    runner: "Elliot Chen",
    status: "matched",
    source: "strava",
    time: "24:18",
  },
  {
    position: 5,
    runner: "Maya Okafor",
    status: "matched",
    source: "strava",
    time: "25:06",
  },
  {
    position: 6,
    runner: "Sam Taylor",
    status: "matched",
    source: "strava",
    time: "25:44",
  },
  {
    position: 7,
    runner: "Priya Shah",
    status: "matched",
    source: "strava",
    time: "26:31",
  },
  {
    position: 8,
    runner: "Daniel Morgan",
    status: "matched",
    source: "strava",
    time: "27:10",
  },
  {
    position: null,
    runner: "Aisha Robinson",
    status: "needs_review",
    source: "strava",
    time: "28:02",
  },
  {
    position: null,
    runner: "Lucas Green",
    status: "missing",
    source: "none",
    time: null,
  },
];

const statusLabels: Record<DemoResultStatus, string> = {
  matched: "Matched",
  needs_review: "Needs review",
  missing: "Missing",
};

const sourceLabels: Record<DemoResultSource, string> = {
  strava: "Strava",
  none: "None",
};

export default function DemoResultsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.header} aria-labelledby="sample-results-title">
        <div>
          <p className={styles.eyebrow}>Sample review view</p>
          <h1 id="sample-results-title">Sample private event results</h1>
          <p>
            Read-only sample status for a synthetic informal running event. This
            page does not check Strava, write results, publish results, or edit
            runner data.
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
        </dl>
      </section>

      <section className={styles.panel} aria-labelledby="sample-results">
        <h2 id="sample-results">Event result review</h2>

        <div className={styles.tableWrapper}>
          <table className={styles.resultsTable}>
            <colgroup>
              <col />
              <col />
              <col className={styles.statusColumn} />
              <col className={styles.sourceColumn} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>Position</th>
                <th>Runner</th>
                <th>Status</th>
                <th>Source</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {resultRows.map((row) => (
                <tr key={row.runner}>
                  <td>{row.position ?? "-"}</td>
                  <td>{row.runner}</td>
                  <td>{statusLabels[row.status]}</td>
                  <td>{sourceLabels[row.source]}</td>
                  <td>{row.time ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
