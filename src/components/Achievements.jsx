import { FiAward, FiExternalLink } from "react-icons/fi";
import { CONFIG } from "../config";
import Section from "./Section";

// Achievement cards are rendered from CONFIG and share the portfolio reveal animation.
export default function Achievements() {
  return (
    <Section
      id="achievements"
      title="Achievements"
      subtitle="Recognition & milestones"
    >
      <ol className="border-l-2 border-indigo-200 dark:border-indigo-400/30">
        {CONFIG.achievements.map((achievement) => (
          <li key={achievement.title} className="relative pb-2 pl-8">
            <span className="absolute -left-[17px] top-5 inline-flex size-8 items-center justify-center rounded-full border-4 border-white bg-indigo-100 text-indigo-700 dark:border-slate-900 dark:bg-indigo-400/20 dark:text-indigo-300">
              <FiAward aria-hidden="true" size={15} />
            </span>
            <article className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/40 sm:p-8">
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                {achievement.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-indigo-700 dark:text-indigo-300">
                {achievement.organizer}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                {achievement.description}
              </p>
              <a
                href={CONFIG.links[achievement.link]}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Learn More
                <FiExternalLink aria-hidden="true" size={15} />
              </a>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
