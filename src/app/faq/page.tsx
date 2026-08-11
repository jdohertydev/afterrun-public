import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "../page.module.css";

type FaqItem = {
  question: string;
  answer: ReactNode;
};

type FaqSection = {
  id: string;
  title: string;
  items: FaqItem[];
};

const faqSections: FaqSection[] = [
  {
    id: "quick-overview",
    title: "Quick overview",
    items: [
      {
        question: "What is AfterRun?",
        answer:
          "AfterRun is a lightweight, low-admin results tool for informal running events where results are optional. It helps organisers prepare simple private results after timed runners opt in and record normally.",
      },
      {
        question: "Who is AfterRun for?",
        answer:
          "AfterRun is for organisers of small or informal running events who want optional results without turning the event into a formal race setup.",
      },
      {
        question: "Is timing optional?",
        answer:
          "Yes. Timing is optional. Timed runners opt in to results, while untimed runners can still take part socially.",
      },
      {
        question: "Can untimed runners still join?",
        answer:
          "Yes. Untimed runners can join socially without connecting with Strava and without appearing in results.",
      },
      {
        question: "What problem does AfterRun solve?",
        answer:
          "AfterRun helps organisers offer optional results without chips, barcodes, scanners, finish funnels, manual stopwatch timing, live timing infrastructure, or lots of finish-line admin.",
      },
    ],
  },
  {
    id: "how-delayed-results-work",
    title: "How delayed results work",
    items: [
      {
        question: "Is AfterRun live timing?",
        answer:
          "No. AfterRun is delayed, not live. It checks for event activities after the organiser's deadline and keeps results private for review.",
      },
      {
        question: "When does AfterRun check Strava?",
        answer:
          "AfterRun checks at the organiser's upload deadline and then checks once more one hour later.",
      },
      {
        question: "What is the first check?",
        answer:
          "The first check happens at the upload deadline. It looks for activities from timed runners who opted in and connected with Strava for the event.",
      },
      {
        question: "What is the second check?",
        answer:
          "The second check happens one hour later. It gives normal Strava sync delays a little extra time without turning AfterRun into constant polling.",
      },
      {
        question: "Why does AfterRun check twice?",
        answer:
          "Two checks keep the workflow calm and delayed while still giving runners time for normal upload or sync delays.",
      },
      {
        question: "What happens if a runner uploads late?",
        answer:
          "If the activity appears before the second check, it can still be considered. If it is not available by then, the row may stay missing until the organiser decides what to do.",
      },
    ],
  },
  {
    id: "for-timed-runners",
    title: "For timed runners",
    items: [
      {
        question: "What does a timed runner need to do?",
        answer:
          "A timed runner opts in, connects with Strava, records the run normally on their own watch or phone, and lets the activity sync to Strava as normal.",
      },
      {
        question: "Do runners upload anything directly to AfterRun?",
        answer:
          "No. Timed runners record and sync through Strava as normal. There is no separate AfterRun activity upload.",
      },
      {
        question: "Can runners use their own watch or phone?",
        answer:
          "Yes. Timed runners use their own watch or phone, just as they normally would.",
      },
      {
        question: "When should runners start and stop their watch?",
        answer:
          "Timed runners should start recording at the organiser's group start signal and stop at the agreed finish point. They should avoid pausing during the run.",
      },
      {
        question: "What happens if a runner forgets to upload to Strava?",
        answer:
          "If AfterRun cannot find a suitable synced activity by the checks, the runner's row may stay missing until the organiser reviews it.",
      },
      {
        question: "Does a timed runner need a chip, barcode, bib, or scanner?",
        answer:
          "No. A timed runner records with their own device and lets the activity sync to Strava. No chip, barcode, bib, or scanner is needed for AfterRun.",
      },
    ],
  },
  {
    id: "for-organisers",
    title: "For organisers",
    items: [
      {
        question: "What does the organiser do?",
        answer:
          "The organiser prepares the event, invites timed runners, sets the upload deadline, reviews results after the checks, resolves unclear rows, and decides what is ready.",
      },
      {
        question: "Does the organiser control the final results?",
        answer:
          "Yes. AfterRun is review-first. The organiser decides what should be accepted, held for review, or handled privately outside the runner flow.",
      },
      {
        question: "Do I need volunteers at the finish?",
        answer:
          "AfterRun is designed to keep finish-line admin low. It does not require a chip setup, scanners, or a formal finish process.",
      },
      {
        question: "Can I keep results private?",
        answer:
          "Yes. Results are private by default and are meant to be reviewed before anything is shared.",
      },
      {
        question: "Is AfterRun suitable for a small group test or informal club run?",
        answer:
          "Yes. That is the intended shape: informal running events where some people want optional results and others may simply join socially.",
      },
    ],
  },
  {
    id: "strava-visibility-consent",
    title: "Strava, visibility, and consent",
    items: [
      {
        question: "Why does AfterRun use Strava?",
        answer:
          "Many runners already record activities with Strava. AfterRun uses that existing recording habit so timed runners do not need a new timing device or separate upload.",
      },
      {
        question: "Does AfterRun scrape public Strava leaderboards?",
        answer:
          "No. AfterRun does not scrape public Strava leaderboards or public activity pages. It uses consent-based access for timed runners who opt in for an event.",
      },
      {
        question: "What Strava access does AfterRun need?",
        answer:
          "AfterRun uses the minimum Strava access needed for the result check. It is designed around reading a consenting timed runner's activities for the event.",
      },
      {
        question: "Do activities need to be visible on Strava?",
        answer:
          "For automatic matching in the current version, the event activity needs to be visible enough for AfterRun to read it, such as Followers or Everyone.",
      },
      {
        question: "What happens if an activity is set to Only You?",
        answer:
          "Activities set to Only You or private do not auto-match in this version and may need private organiser review.",
      },
      {
        question: "Is AfterRun part of Strava?",
        answer:
          "No. AfterRun is standalone and is not part of Strava. Runners still record and sync in Strava as normal.",
      },
    ],
  },
  {
    id: "results-statuses-rankings",
    title: "Results, statuses, and rankings",
    items: [
      {
        question: "What results does AfterRun show?",
        answer:
          "AfterRun results are minimal: runner name, position, time, status, source, and optional category or club where relevant.",
      },
      {
        question: 'What does "Matched" mean?',
        answer:
          "Matched means the result has been accepted for the draft results. In this portfolio demo, matched results are shown only in the sample private result view.",
      },
      {
        question: 'What does "Needs review" mean?',
        answer:
          "Needs review means AfterRun found something the organiser should check before ranking the result. It is not an accusation or an error.",
      },
      {
        question: 'What does "Missing" mean?',
        answer:
          "Missing means no suitable activity has been found for that timed runner yet.",
      },
      {
        question: "Does AfterRun provide public manual result entry?",
        answer:
          "The demo does not provide public, self-service, runner-entered, or live organiser manual-entry UI.",
      },
      {
        question: "Which runners get positions?",
        answer:
          "Only matched results receive numeric positions. Needs review, missing, and removed rows stay out of rankings until the organiser resolves them.",
      },
      {
        question: "Why do some rows not have a position?",
        answer:
          "Needs review, missing, and removed rows are not ranked. They stay out of the ranked results until the organiser resolves them.",
      },
      {
        question: "Are results public?",
        answer:
          "No. AfterRun is private and review-first by default. It is not a public leaderboard product.",
      },
    ],
  },
  {
    id: "review-cases",
    title: "Review cases",
    items: [
      {
        question: "Why might a result need review?",
        answer:
          "A result needs review when AfterRun finds something close or unclear that the organiser should check before ranking.",
      },
      {
        question: "What if the activity starts outside the expected window?",
        answer:
          "The row should be flagged for organiser review because the activity started outside the expected window.",
      },
      {
        question: "What if the activity distance is too short or too long?",
        answer:
          "The row should be flagged for organiser review because the distance was outside the expected range.",
      },
      {
        question: "What if more than one activity could match?",
        answer:
          "AfterRun should not guess. The row should be marked needs review so the organiser can decide.",
      },
      {
        question: "What if the runner recorded the wrong activity type?",
        answer:
          "The organiser should review it before accepting the result.",
      },
      {
        question: "What if elapsed time and moving time are different?",
        answer:
          "A significant difference should be reviewed. It may reflect pauses, stopped time, device behaviour, or Strava calculation behaviour.",
      },
      {
        question: "Does AfterRun use elapsed time or moving time?",
        answer:
          "AfterRun uses elapsed time as the result basis. Moving time is not used for ranking.",
      },
      {
        question: "What happens when Strava matching is not enough?",
        answer:
          "The row stays private for organiser review. Any future exception handling or correction must remain organiser-controlled and private, not public or runner-entered.",
      },
    ],
  },
  {
    id: "privacy-data",
    title: "Privacy and data",
    items: [
      {
        question: "What data does AfterRun show?",
        answer:
          "AfterRun shows minimal result information only, such as runner name, time, position, status, source, and optional category or club.",
      },
      {
        question: "Does AfterRun show maps or GPS traces?",
        answer: "No. AfterRun does not show maps or GPS traces.",
      },
      {
        question: "Does AfterRun show heart rate, cadence, power, or calories?",
        answer:
          "No. AfterRun does not show heart rate, cadence, power, calories, or unnecessary analytics.",
      },
      {
        question: "Does AfterRun store full Strava activity details?",
        answer:
          "AfterRun is designed to avoid storing full Strava activity details as event results. The normal result view stays minimal.",
      },
      {
        question: "Are results public by default?",
        answer:
          "No. Results are private and review-first by default.",
      },
      {
        question: "Can runners request deletion?",
        answer: (
          <>
            In a live AfterRun service, runners would be able to request
            deletion of event data. See the{" "}
            <Link href="/data-deletion">data deletion page</Link> for details.
          </>
        ),
      },
      {
        question: "Where can I read the privacy information?",
        answer: (
          <>
            Read the <Link href="/privacy">privacy page</Link>,{" "}
            <Link href="/data-deletion">data deletion page</Link>, or{" "}
            <Link href="/support">support page</Link>.
          </>
        ),
      },
    ],
  },
  {
    id: "what-afterrun-is-not",
    title: "What AfterRun is not",
    items: [
      {
        question: "Is AfterRun a formal race timing system?",
        answer:
          "No. AfterRun is a lightweight optional-results tool for informal running events.",
      },
      {
        question: "Is AfterRun chip timing?",
        answer: "No. AfterRun does not use chip timing.",
      },
      {
        question: "Is AfterRun live timing?",
        answer: "No. AfterRun checks later and is not live timing.",
      },
      {
        question: "Is AfterRun a public Strava leaderboard scraper?",
        answer:
          "No. AfterRun does not scrape public Strava leaderboards or public activity pages.",
      },
      {
        question: "Is AfterRun a full race registration platform?",
        answer:
          "No. AfterRun is focused on optional delayed results, not full event registration.",
      },
      {
        question: "Is AfterRun a manual stopwatch app?",
        answer:
          "No. Timed runners record on their own watch or phone and sync to Strava as normal.",
      },
      {
        question: "Is AfterRun a parkrun clone?",
        answer:
          "No. AfterRun is a standalone optional-results tool for informal running events.",
      },
      {
        question: "Is AfterRun part of Strava?",
        answer: "No. AfterRun is standalone and is not part of Strava.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <main className={`${styles.page} ${styles.faqPage}`}>
      <SiteHeader />

      <section
        className={`${styles.demoHero} ${styles.readableHero}`}
        aria-labelledby="faq-title"
      >
        <div className={styles.readableBlock}>
          <h1 id="faq-title">Frequently asked questions</h1>
          <p className={styles.summary}>
            Answers for organisers and timed runners using AfterRun for informal
            running events with optional results.
          </p>
          <p className={styles.reassurance}>
            AfterRun is delayed, private-first, and consent-based, not live
            timing or a public Strava leaderboard.
          </p>
          <div className={styles.faqHeroActions}>
            <Link className={styles.demoLink} href="/events/demo">
              View the demo
            </Link>
            <Link className={styles.demoLink} href="/events/demo/results">
              View sample results
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.faqLayout}>
        <nav className={styles.faqNav} aria-label="FAQ categories">
          <p>On this page</p>
          <ul>
            {faqSections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.faqSections}>
          {faqSections.map((section) => (
            <section
              className={styles.faqSection}
              id={section.id}
              key={section.id}
              aria-labelledby={`${section.id}-title`}
            >
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <div className={styles.faqItems}>
                {section.items.map((item) => (
                  <article className={styles.faqItem} key={item.question}>
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
