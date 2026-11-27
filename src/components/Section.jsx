import { useReveal } from "../hooks/useReveal";

// Shared section layout keeps portfolio sections consistent and revealable.
export default function Section({ title, subtitle, id, children }) {
  const { ref, isRevealed } = useReveal();

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 px-5 py-20 sm:px-8"
    >
      <div
        className={`mx-auto max-w-6xl rounded-2xl border border-slate-200/80 bg-white/80 p-8 shadow-lg shadow-slate-900/5 transition-all duration-700 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-black/20 sm:p-12 ${
          isRevealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
          {title}
        </p>
        <h2
          id={`${id}-title`}
          className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          {subtitle}
        </h2>
        {children && (
          <div className="mt-8 text-slate-600 dark:text-slate-300">{children}</div>
        )}
      </div>
    </section>
  );
}
