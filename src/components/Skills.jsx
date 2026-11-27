import {
  FiCheckCircle,
  FiMessageCircle,
} from "react-icons/fi";
import {
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
} from "react-icons/si";
import { CONFIG } from "../config";
import Section from "./Section";

const skillIcons = {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiReact,
  SiExpress,
  SiMongodb,
  FiMessageCircle,
};

// Skill groups and their badges are driven by the editable CONFIG data.
export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies & strengths">
      <div className="space-y-8">
        {CONFIG.skills.map(({ group, items }) => (
          <div key={group}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-600 dark:text-slate-300">
              {group}
            </h3>
            <ul className="flex flex-wrap gap-3">
              {items.map((skill) => {
                const Icon = skillIcons[skill.icon];
                const verificationLabel =
                  skill.verificationTooltip || `Verified: ${skill.name}`;

                return (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:border-indigo-400/50"
                  >
                    <Icon
                      aria-hidden="true"
                      className="text-indigo-600 dark:text-indigo-400"
                      size={18}
                    />
                    <span>{skill.name}</span>
                    {skill.verified && (
                      <a
                        href={CONFIG.links.careerezi}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={verificationLabel}
                        aria-label={verificationLabel}
                        className="ml-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:bg-emerald-400/20"
                      >
                        <FiCheckCircle aria-hidden="true" size={13} />
                        Verified
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
