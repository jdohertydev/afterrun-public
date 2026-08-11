import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "./page.module.css";

const steps = [
  {
    title: "Opt in",
    description: "Timed runners connect Strava with event consent.",
  },
  {
    title: "Run normally",
    description: "They use their own watch or phone.",
  },
  {
    title: "Sync to Strava",
    description: "Their activity syncs as normal to Strava.",
  },
  {
    title: "Results later",
    description: "AfterRun prepares simple private results.",
  },
];

export default function Home() {
  return (
    <main className={`${styles.page} ${styles.homePage}`}>
      <SiteHeader />

      <section className={`${styles.hero} ${styles.homeHero}`} aria-labelledby="page-title">
        <div className={styles.homeHeroText}>
          <p className={styles.eyebrow}>
            For informal running events
          </p>
          <h1 id="page-title" className={styles.visuallyHidden}>
            AfterRun Race Timing
          </h1>
          <p className={styles.tagline}>
            Simple private results without chips, barcodes, scanners, finish
            funnels, stopwatch timing, or live timing systems.
          </p>
          <p className={styles.summary}>
            Timed runners opt in, connect Strava with consent, record
            normally, and let the activity sync to Strava. AfterRun checks
            later after the event deadline and helps prepare simple private
            results.
          </p>
        </div>

        <figure className={styles.heroFlowFigure}>
          <Image
            className={styles.flowIllustration}
            src="/images/afterrun-flow-homepage.png"
            alt="Illustration showing the AfterRun flow: timed runners opt in, run normally, sync to Strava, and receive private results later."
            width={1672}
            height={941}
            priority
          />
        </figure>

        <div className={styles.homeHeroAction}>
          <Link className={styles.demoLink} href="/events/demo">
            View sample demo
          </Link>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="what-afterrun-is">
        <h2 id="what-afterrun-is">What AfterRun is</h2>
        <p>
          AfterRun helps informal and small-scale running events offer optional
          results without chip timing, barcode scanning, finish funnels, manual
          stopwatch timing, live timing systems, or lots of admin.
        </p>
        <p>
          It is private-first, consent-based, and built around delayed results.
          Timed runners choose to take part in results for a specific event;
          untimed runners can still join socially without connecting Strava or
          appearing in results.
        </p>
        <p>
          AfterRun is not live timing, formal race timing, a public Strava
          leaderboard scraper, or a public results platform by default.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="how-it-works">
        <h2 id="how-it-works">How it works</h2>
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="runner-types">
        <h2 id="runner-types">Timed or untimed</h2>
        <p>
          Timing is optional. Runners can choose whether they want to be
          included in private results for an event.
        </p>
        <div className={styles.runnerCards}>
          <article>
            <h3>Timed runner</h3>
            <p>
              Opts in to results, gives event-specific consent, connects Strava
              for the event, records normally using their own watch or phone,
              and lets the activity sync to Strava before AfterRun checks later.
            </p>
          </article>
          <article>
            <h3>Untimed runner</h3>
            <p>
              Joins socially, does not need to connect Strava, and does not
              appear in the results.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="private-by-design">
        <h2 id="private-by-design">Private by design</h2>
        <p>
          Timed runners connect Strava only when they choose to be included in
          results for a specific event. AfterRun checks later for a matching
          activity and uses only the minimal information needed to prepare
          private results.
        </p>
        <p>
          AfterRun does not show maps, GPS traces, heart rate, cadence, power,
          activity names, or full Strava activity data.{" "}
          <Link href="/privacy">Read the privacy notes</Link>.
        </p>
      </section>

      <section className={styles.demo} aria-labelledby="demo-overview">
        <div className={styles.demoIntro}>
          <h2 id="demo-overview">Sample demo event</h2>
          <p>
            A dedicated static demo event shows the delayed results flow using
            sample runners and sample results. The demo uses sample data.
          </p>
          <Link className={styles.demoLink} href="/events/demo">
            View sample demo
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
