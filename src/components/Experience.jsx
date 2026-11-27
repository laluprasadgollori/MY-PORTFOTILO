import { CONFIG } from "../config";
import Section from "./Section";

// Work history entries render as an editable vertical timeline.
export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Professional experience"
    >
      <ol className="border-l-2 border-indigo-200 dark:border-indigo-400/30">
        {CONFIG.experience.map((entry) => (
          <li key={`${entry.company}-${entry.role}`} className="relative pb-2 pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-1 size-4 rounded-full border-4 border-white bg-indigo-600 dark:border-slate-900 dark:bg-indigo-400"
            />
            <article>
              <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                {entry.period}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">
                {entry.role}
              </h3>
              <p className="mt-1 font-medium text-slate-700 dark:text-slate-200">
                {entry.company}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {entry.employmentType} · {entry.location}
              </p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
