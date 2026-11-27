import { useState } from "react";
import {
  FiBookOpen,
  FiBriefcase,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMapPin,
} from "react-icons/fi";
import { CONFIG } from "../config";
import { useReveal } from "../hooks/useReveal";

// Intro section presents profile details and the primary portfolio actions.
export default function Hero() {
  const [profileImageLoaded, setProfileImageLoaded] = useState(true);
  const { ref, isRevealed } = useReveal();
  const { profile, assets, links } = CONFIG;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-20"
    >
      <div
        className={`mx-auto flex max-w-5xl flex-col items-center text-center transition-all duration-700 ${
          isRevealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        <div className="relative mb-8">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-indigo-500/30 blur-xl"
          />
          <div className="relative size-36 rounded-full bg-gradient-to-br from-indigo-400 via-indigo-600 to-violet-500 p-1 shadow-xl shadow-indigo-500/20 sm:size-44">
            <div className="flex size-full items-center justify-center overflow-hidden rounded-full bg-indigo-100 ring-4 ring-white dark:bg-indigo-950 dark:ring-slate-950">
              {profileImageLoaded ? (
                <img
                  src={assets.profile}
                  alt={profile.name}
                  onError={() => setProfileImageLoaded(false)}
                  className="size-full object-cover"
                />
              ) : (
                <span
                  role="img"
                  aria-label={`${profile.name} initials`}
                  className="text-5xl font-semibold tracking-wide text-indigo-700 dark:text-indigo-300 sm:text-6xl"
                >
                  GL
                </span>
              )}
            </div>
          </div>
        </div>

        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
          <span
            aria-hidden="true"
            className="relative flex size-2.5"
          >
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
          </span>
          Open to internships &amp; full-time
        </p>

        <h1
          id="hero-title"
          className="text-4xl font-extrabold tracking-tight text-indigo-800 dark:text-indigo-300 sm:text-6xl md:text-7xl"
        >
          {profile.name}
        </h1>
        <p className="mt-5 max-w-3xl text-lg font-medium leading-relaxed text-indigo-700 dark:text-indigo-300 sm:text-xl">
          {profile.headline}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
          I build thoughtful digital experiences and explore how AI can help
          solve real-world problems.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <FiBookOpen aria-hidden="true" className="shrink-0 text-indigo-600 dark:text-indigo-400" />
            {profile.program}
          </span>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
            ·
          </span>
          <span className="inline-flex items-center gap-2">
            <FiMapPin aria-hidden="true" className="text-indigo-600 dark:text-indigo-400" />
            {profile.location}
          </span>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
            ·
          </span>
          <span className="inline-flex items-center gap-2">
            <FiGlobe aria-hidden="true" className="text-indigo-600 dark:text-indigo-400" />
            {profile.languages.join(", ")}
          </span>
        </div>

        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="#projects"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            View Projects
          </a>
          <a
            href={assets.resume}
            download
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-white/15 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-white/15 dark:text-slate-100 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
          >
            <FiGithub aria-hidden="true" size={19} />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
          >
            <FiLinkedin aria-hidden="true" size={19} />
          </a>
          <a
            href={links.careerezi}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="CareerEzi website"
            className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
          >
            <FiBriefcase aria-hidden="true" size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
