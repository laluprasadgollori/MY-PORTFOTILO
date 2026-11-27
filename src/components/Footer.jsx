import { useState } from "react";
import {
  FiBriefcase,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { CONFIG } from "../config";

const socialLinks = [
  { label: "GitHub", href: CONFIG.links.github, icon: FiGithub, external: true },
  {
    label: "LinkedIn",
    href: CONFIG.links.linkedin,
    icon: FiLinkedin,
    external: true,
  },
  {
    label: "CareerEzi",
    href: CONFIG.links.careerezi,
    icon: FiBriefcase,
    external: true,
  },
  { label: "Email", href: CONFIG.links.email, icon: FiMail },
];

// Footer closes the page with social links, signature, and attribution.
export default function Footer() {
  const [signatureLoaded, setSignatureLoaded] = useState(true);

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 px-5 py-10 dark:border-white/10 dark:bg-slate-950/60 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        {signatureLoaded ? (
          <img
            src={CONFIG.assets.signature}
            alt={`${CONFIG.profile.name} signature`}
            onError={() => setSignatureLoaded(false)}
            className="h-12 max-w-48 object-contain"
          />
        ) : (
          <span className="font-signature text-3xl text-slate-900 dark:text-white">
            {CONFIG.profile.name}
          </span>
        )}

        <nav aria-label="Footer social links">
          <ul className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-1 text-sm text-slate-500 dark:text-slate-400">
          <p>© 2026 {CONFIG.profile.name}</p>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Powered by CareerEzi
          </p>
        </div>
      </div>
    </footer>
  );
}
