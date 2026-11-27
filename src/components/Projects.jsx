import { FiExternalLink, FiGithub } from "react-icons/fi";
import { CONFIG } from "../config";
import Section from "./Section";

// Project cards render from CONFIG so additional work can be added without changing layout.
export default function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="Featured work">
      <div className="grid gap-5">
        {CONFIG.projects.map((project) => (
          <article
            key={project.name}
            className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/40 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                {project.featured && (
                  <span className="mb-3 inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300">
                    Featured
                  </span>
                )}
                <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {project.meta}
                </p>
              </div>
              {(project.sourceLink || project.learnMoreLink) && (
                <div className="flex flex-wrap gap-2">
                  {project.sourceLink && (
                    <a
                      href={CONFIG.links[project.sourceLink]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                      <FiGithub aria-hidden="true" size={17} />
                      Source Code
                      <FiExternalLink aria-hidden="true" size={14} />
                    </a>
                  )}
                  {project.learnMoreLink && (
                    <a
                      href={CONFIG.links[project.learnMoreLink]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-white/10 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
                    >
                      Learn More
                      <FiExternalLink aria-hidden="true" size={14} />
                    </a>
                  )}
                </div>
              )}
            </div>

            {project.image && (
              <a
                href={project.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full-size image for ${project.name}`}
                className="mb-6 mt-6 block overflow-hidden rounded-xl border border-slate-200 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-white/10 dark:bg-slate-900"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt || `${project.name} project`}
                  loading="lazy"
                  className="mx-auto max-h-[28rem] w-full object-contain transition-transform duration-300 hover:scale-[1.02]"
                />
              </a>
            )}

            <p className="mt-6 max-w-4xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
              {project.description}
            </p>

            <ul
              aria-label={`${project.name} technologies`}
              className="mt-6 flex flex-wrap gap-2"
            >
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
