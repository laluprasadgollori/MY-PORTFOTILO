import { useEffect, useState } from "react";
import { FiAward, FiCode, FiStar, FiTrendingUp } from "react-icons/fi";
import { useReveal } from "../hooks/useReveal";

const stats = [
  { label: "Problems Solved", value: 17, icon: FiCode },
  { label: "Certificates", value: 2, icon: FiAward },
  { label: "Career Points", value: 2380, icon: FiStar },
  { label: "Day Longest Streak", value: 4, icon: FiTrendingUp },
];

// Count values animate once when the statistics enter the viewport.
export default function Stats() {
  const { ref, isRevealed } = useReveal();
  const [counts, setCounts] = useState(() => stats.map(() => 0));

  useEffect(() => {
    if (!isRevealed) return undefined;

    const targets = stats.map(({ value }) => value);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCounts(targets);
      return undefined;
    }

    let animationFrame;
    let startTime;
    const duration = 1200;

    function animate(timestamp) {
      if (startTime === undefined) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCounts(targets.map((target) => Math.floor(target * progress)));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    }

    animationFrame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [isRevealed]);

  return (
    <section
      ref={ref}
      aria-label="Portfolio statistics"
      className="px-5 py-8 sm:px-8 sm:py-12"
    >
      <div
        className={`mx-auto grid max-w-6xl grid-cols-2 gap-4 transition-all duration-700 sm:gap-5 lg:grid-cols-4 ${
          isRevealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        {stats.map(({ label, value, icon: Icon }, index) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 text-center shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-black/20 sm:p-7"
          >
            <span className="mx-auto inline-flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
              <Icon aria-hidden="true" size={21} />
            </span>
            <p className="mt-4 text-3xl font-bold tabular-nums tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              {new Intl.NumberFormat("en-US").format(counts[index])}
            </p>
            <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
