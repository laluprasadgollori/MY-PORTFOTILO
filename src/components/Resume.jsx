import { useEffect, useState } from "react";
import {
  FiCheckCircle,
  FiDownload,
  FiExternalLink,
  FiFileText,
} from "react-icons/fi";
import { CONFIG } from "../config";
import Section from "./Section";

// Keep resume actions identical between the desktop preview and mobile card.
function ResumeActions() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={CONFIG.assets.resume}
        download
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        <FiDownload aria-hidden="true" size={17} />
        Download Resume
      </a>
      <a
        href={CONFIG.assets.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
      >
        Open in New Tab
        <FiExternalLink aria-hidden="true" size={15} />
      </a>
      <a
        href={CONFIG.assets.resume}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Verify resume by opening the PDF"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-200 px-5 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-emerald-400/20 dark:text-emerald-300 dark:hover:bg-emerald-400/10"
      >
        <FiCheckCircle aria-hidden="true" size={16} />
        Verify Resume
      </a>
    </div>
  );
}

// Desktop users get an embedded PDF; mobile users get a compact download card.
export default function Resume() {
  const [resumeAvailable, setResumeAvailable] = useState(null);

  useEffect(() => {
    let isMounted = true;

    fetch(CONFIG.assets.resume, { method: "HEAD" })
      .then((response) => {
        const contentType = response.headers.get("content-type") || "";
        const isPdf = /^application\/pdf(?:\s*;|$)/i.test(contentType);
        if (isMounted) setResumeAvailable(response.ok && isPdf);
      })
      .catch(() => {
        if (isMounted) setResumeAvailable(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Section id="resume" title="Resume" subtitle="A closer look at my experience">
      <div className="hidden space-y-5 md:block">
        <ResumeActions />
        <div className="h-[700px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-inner dark:border-white/10 dark:bg-slate-950/60">
          {resumeAvailable === true ? (
            <object
              data={CONFIG.assets.resume}
              type="application/pdf"
              aria-label="Resume PDF preview"
              onError={() => setResumeAvailable(false)}
              className="size-full"
            >
              <p className="sr-only">
                Resume preview unavailable. Use the buttons above to open or
                download the PDF.
              </p>
            </object>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-slate-600 dark:text-slate-300">
              <FiFileText
                aria-hidden="true"
                size={40}
                className="text-indigo-600 dark:text-indigo-400"
              />
              <p className="font-medium">
                {resumeAvailable === false
                  ? "The resume preview isn’t available right now. You can still open or download the PDF using the buttons above."
                  : "Checking for the resume PDF…"}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/40 md:hidden">
        <div className="mb-5 flex justify-center text-indigo-600 dark:text-indigo-400">
          <FiFileText aria-hidden="true" size={44} />
        </div>
        <ResumeActions />
      </div>
    </Section>
  );
}
