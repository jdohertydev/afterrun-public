import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "../../page.module.css";

const steps = [
  {
    title: "Timed runners record normally",
    description:
      "They use their own watch or phone during the informal running event.",
  },
  {
    title: "Activity syncs to Strava",
    description:
      "Timed runners sync to Strava as normal, with nothing unusual to do.",
  },
  {
    title: "AfterRun checks later",
    description:
      "AfterRun is delayed, not live. It checks after the event instead of timing people on the course.",
  },
  {
    title: "Organiser reviews the results",
    description:
      "The organiser gets a private view of the results and decides what is ready.",
  },
];

const controlScenarios = [
  {
    title: "Needs review",
    description:
      "Something looks close, but the organiser should check it before ranking the result.",
  },
  {
    title: "Missing",
    description: "No suitable Strava activity has been found yet.",
  },
  {
    title: "Organiser review",
    description:
      "Unclear results stay private so the organiser can decide what is ready.",
  },
];

export default function DemoEventPage() {
  return (
    <main className={styles.page}>
      <SiteHeader />

      <section className={styles.productHero} aria-labelledby="demo-title">
        <div>
          <h1 id="demo-title">No chip, no barcode, no worries.</h1>
          <p>
            Simple optional results for organisers of informal running events.
            Timed runners record normally, sync to Strava, and AfterRun helps
            you review private results later.
          </p>
        </div>
      </section>

      <section className={styles.productMoment} aria-labelledby="runner-view">
        <div className={styles.demoIntro}>
          <h2 id="runner-view">What the timed runner sees</h2>
          <p>
            A simple sample join page shows the timed runner the event details,
            consent message, and Strava connection step. After the event, the sample
            results page shows how private results could look once the organiser has
            reviewed them.
          </p>
          <div>
            <Link className={styles.demoLink} href="/events/demo/join">
              View sample join page
            </Link>
          </div>
          <div>
            <Link className={styles.demoLink} href="/events/demo/results">
              View sample private results
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.productSection} aria-labelledby="how-it-works">
        <div className={styles.demoIntro}>
          <h2 id="how-it-works">Simple for runners, calmer for organisers</h2>
          <p>
            Timed runners record on their watch or phone as normal and sync to
            Strava as normal. AfterRun helps the organiser review results later,
            so the event does not need live timing.
          </p>
        </div>

        <ol className={styles.productSteps}>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.productSection} aria-labelledby="control">
        <div className={styles.demoIntro}>
          <h2 id="control">You&apos;re always in control</h2>
          <p>
            Some results need a second look, and that is fine. AfterRun flags
            them clearly so the organiser can decide what to do.
          </p>
        </div>

        <div className={styles.controlCards}>
          {controlScenarios.map((scenario) => (
            <article key={scenario.title}>
              <h3>{scenario.title}</h3>
              <p>{scenario.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.privacyStrip} aria-labelledby="privacy">
        <div>
          <p className={styles.eyebrow}>Privacy</p>
          <h2 id="privacy">Private until the organiser is ready</h2>
          <p>
            Results stay private until the organiser is ready. AfterRun only
            uses what timed runners consent to share for the event, and does not
            show maps, GPS traces, heart rate, cadence, power, calories,
            activity IDs, upload IDs, or full Strava activity details.
          </p>
          <p className={styles.faqPrompt}>
            Have questions? <Link href="/faq">Read the FAQ</Link>.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
