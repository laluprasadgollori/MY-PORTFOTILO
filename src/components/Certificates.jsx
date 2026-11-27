import { useEffect, useRef, useState } from "react";
import {
  FiAward,
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiExternalLink,
  FiEye,
  FiFileText,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";
import { CONFIG } from "../config";
import Section from "./Section";

const categories = ["All", "Courses", "Other"];

// Each card handles its own thumbnail failure without leaving a broken image.
function CertificateCard({ certificate, onOpen }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-white/10 dark:bg-slate-950/40">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${certificate.title} certificate image`}
        className="group relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-indigo-600 dark:bg-slate-800"
      >
        {imageFailed ? (
          <span className="flex size-full flex-col items-center justify-center gap-3 bg-slate-100 px-6 text-center text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <FiFileText aria-hidden="true" size={40} className="text-slate-400" />
            <span className="text-sm font-medium">{certificate.title}</span>
          </span>
        ) : (
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        <span className="absolute inset-0 flex items-center justify-center bg-slate-950/0 text-white opacity-0 transition-all group-hover:bg-slate-950/35 group-hover:opacity-100 group-focus-visible:bg-slate-950/35 group-focus-visible:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/70 px-4 py-2 text-sm font-medium">
            <FiEye aria-hidden="true" />
            Preview
          </span>
        </span>
      </button>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
              {certificate.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {certificate.issuer || "Issuer not listed"}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {certificate.date}
            </p>
          </div>
          {certificate.verified && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              <FiAward aria-hidden="true" size={14} />
              Verified by CareerEzi
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={certificate.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <FiEye aria-hidden="true" size={15} />
            View
          </a>
          <a
            href={certificate.pdf}
            download
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-white/10 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
          >
            <FiDownload aria-hidden="true" size={15} />
            Download PDF
          </a>
          {certificate.verificationUrl && (
            <a
              href={certificate.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-emerald-200 px-3.5 py-2 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-emerald-400/20 dark:text-emerald-300 dark:hover:bg-emerald-400/10"
            >
              Verify
              <FiExternalLink aria-hidden="true" size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// Filterable certificate cards share a full-screen, keyboard-accessible image viewer.
export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [failedPreviewImage, setFailedPreviewImage] = useState(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);
  const isLightboxOpen = selectedIndex !== null;
  const selectedCertificate =
    selectedIndex === null ? null : CONFIG.certificates[selectedIndex];
  const activeTabIndex = categories.indexOf(activeCategory);
  const visibleCertificates = CONFIG.certificates
    .map((certificate, index) => ({ certificate, index }))
    .filter(
      ({ certificate }) =>
        activeCategory === "All" || certificate.category === activeCategory,
    );

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedIndex(
          (currentIndex) =>
            (currentIndex - 1 + CONFIG.certificates.length) %
            CONFIG.certificates.length,
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedIndex(
          (currentIndex) => (currentIndex + 1) % CONFIG.certificates.length,
        );
      } else if (event.key === "Tab") {
        const dialog = document.querySelector('[role="dialog"]');
        const focusableElements = dialog?.querySelectorAll(
          'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen]);

  useEffect(() => {
    setZoom(1);
  }, [selectedIndex]);

  function openLightbox(index) {
    openerRef.current = document.activeElement;
    setSelectedIndex(index);
  }

  function closeLightbox() {
    setSelectedIndex(null);
  }

  function changeCertificate(direction) {
    setSelectedIndex(
      (currentIndex) =>
        (currentIndex + direction + CONFIG.certificates.length) %
        CONFIG.certificates.length,
    );
  }

  return (
    <Section
      id="certificates"
      title="Certificates"
      subtitle="Learning & credentials"
    >
      <div className="space-y-7">
        <div
          role="group"
          aria-label="Filter certificates"
          className="relative flex max-w-md rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-slate-950/60"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-1 top-1 rounded-lg bg-white shadow-sm transition-transform duration-300 ease-out dark:bg-slate-800"
            style={{
              width: `calc((100% - 0.5rem) / ${categories.length})`,
              transform: `translateX(${activeTabIndex * 100}%)`,
            }}
          />
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`relative z-10 flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                activeCategory === category
                  ? "text-indigo-700 dark:text-indigo-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleCertificates.map(({ certificate, index }) => (
            <CertificateCard
              key={certificate.title}
              certificate={certificate}
              onOpen={() => openLightbox(index)}
            />
          ))}
        </div>
      </div>

      {isLightboxOpen && selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
            className="relative flex h-full w-full flex-col items-center justify-center px-4 py-16"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute right-4 top-4 z-10 flex items-center gap-2 sm:right-6 sm:top-6">
              <button
                type="button"
                onClick={() => setZoom((current) => Math.max(1, current - 0.25))}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiZoomOut aria-hidden="true" size={19} />
              </button>
              <button
                type="button"
                onClick={() => setZoom((current) => Math.min(3, current + 0.25))}
                disabled={zoom >= 3}
                aria-label="Zoom in"
                className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiZoomIn aria-hidden="true" size={19} />
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close certificate preview"
                className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <FiX aria-hidden="true" size={21} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => changeCertificate(-1)}
              aria-label="Previous certificate"
              className="absolute left-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
            >
              <FiChevronLeft aria-hidden="true" size={24} />
            </button>

            <div className="flex max-h-full max-w-full flex-col items-center justify-center">
              {failedPreviewImage === selectedCertificate.image ? (
                <div
                  role="img"
                  aria-label={`${selectedCertificate.title} certificate image unavailable`}
                  className="flex aspect-[4/3] w-[min(80vw,48rem)] flex-col items-center justify-center gap-4 rounded-2xl bg-slate-800 px-8 text-center text-slate-300"
                >
                  <FiFileText aria-hidden="true" size={56} />
                  <span className="text-lg font-medium">
                    {selectedCertificate.title}
                  </span>
                </div>
              ) : (
                <div className="max-h-[72vh] max-w-[86vw] overflow-auto">
                  <img
                    key={selectedCertificate.image}
                    src={selectedCertificate.image}
                    alt={`${selectedCertificate.title} certificate`}
                    onError={() =>
                      setFailedPreviewImage(selectedCertificate.image)
                    }
                    className="mx-auto max-h-[72vh] max-w-[86vw] object-contain transition-transform duration-200"
                    style={{
                      transform: `scale(${zoom})`,
                      transformOrigin: "center center",
                    }}
                  />
                </div>
              )}
              <div className="mt-5 text-center text-white">
                <h3
                  id="certificate-lightbox-title"
                  className="text-lg font-semibold sm:text-xl"
                >
                  {selectedCertificate.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedCertificate.date}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => changeCertificate(1)}
              aria-label="Next certificate"
              className="absolute right-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
            >
              <FiChevronRight aria-hidden="true" size={24} />
            </button>
          </div>
        </div>
      )}
    </Section>
  );
}
