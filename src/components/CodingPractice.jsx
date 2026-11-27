import { FiCode, FiExternalLink } from "react-icons/fi";
import { CONFIG } from "../config";
import Section from "./Section";

// CareerEzi activity stays grouped in CONFIG and links to the public profile.
export default function CodingPractice() {
  const { problemsSolved, javascriptProblemsSolved } =
    CONFIG.codingPractice;

  return (
    <Section
      id="coding-practice"
      title="Coding Practice"
      subtitle="Consistent problem solving"
    >
      <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/40 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-start gap-4">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
            <FiCode aria-hidden="true" size={23} />
          </span>
          <div>
            <p className="text-xl font-semibold text-slate-950 dark:text-white">
              {problemsSolved} problems solved on CareerEzi
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {javascriptProblemsSolved} in JavaScript
            </p>
            <p className="mt-4 text-xs font-medium text-slate-600 dark:text-slate-400">
              Powered by CareerEzi
            </p>
          </div>
        </div>
        <a
          href={CONFIG.links.careerezi}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          View Profile
          <FiExternalLink aria-hidden="true" size={15} />
        </a>
      </div>
    </Section>
  );
}
