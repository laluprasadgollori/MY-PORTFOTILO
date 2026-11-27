import { useState } from "react";
import {
  FiBriefcase,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { CONFIG, FORM_ENDPOINT } from "../config";
import Section from "./Section";

const initialFormValues = { name: "", email: "", message: "" };

const contactLinks = [
  {
    label: "Email",
    href: CONFIG.links.email,
    description: "Open your email app to send me a message",
    icon: FiMail,
  },
  {
    label: "GitHub",
    href: CONFIG.links.github,
    description: "Explore my code",
    icon: FiGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: CONFIG.links.linkedin,
    description: "Connect with me",
    icon: FiLinkedin,
    external: true,
  },
  {
    label: "CareerEzi",
    href: CONFIG.links.careerezi,
    description: "View my coding profile",
    icon: FiBriefcase,
    external: true,
  },
];

// Validate the contact fields locally before an optional Formspree submission.
function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) {
    errors.message = "Please enter a message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Your message must be at least 10 characters.";
  }

  return errors;
}

// The form opens a prefilled email draft until FORM_ENDPOINT is configured.
export default function Contact() {
  const [values, setValues] = useState(initialFormValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [submissionError, setSubmissionError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSuccessMessage("");
    setSubmissionError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccessMessage("");
    setSubmissionError("");

    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      if (FORM_ENDPOINT) {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(event.currentTarget),
        });

        if (!response.ok) {
          throw new Error(
            "Your message couldn’t be sent. Please try again in a moment.",
          );
        }
      } else {
        const subject = `Portfolio contact from ${values.name.trim()}`;
        const body = [
          `Name: ${values.name.trim()}`,
          `Email: ${values.email.trim()}`,
          "",
          values.message.trim(),
        ].join("\r\n");
        window.location.href = `${CONFIG.links.email}?subject=${encodeURIComponent(
          subject,
        )}&body=${encodeURIComponent(body)}`;
        setSuccessMessage(
          "Your email app should open with your message ready to send.",
        );
        return;
      }

      setSuccessMessage("Thanks for reaching out! Your message is ready.");
      setValues(initialFormValues);
      setErrors({});
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "Your message couldn’t be sent. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClasses =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-950/60 dark:text-white";

  return (
    <Section id="contact" title="Contact" subtitle="Let’s start a conversation">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {contactLinks.map(
            ({ label, href, description, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/70 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-indigo-400/40"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-300 dark:group-hover:bg-indigo-400/20">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <span>
                  <span className="block font-semibold text-slate-900 dark:text-white">
                    {label}
                  </span>
                  <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">
                    {description}
                  </span>
                </span>
              </a>
            ),
          )}
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-slate-950/40 sm:p-7"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={inputClasses}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                className={inputClasses}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                required
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={`${inputClasses} resize-y`}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          {successMessage && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300"
            >
              {successMessage}
            </p>
          )}
          {submissionError && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800 dark:bg-rose-400/10 dark:text-rose-300"
            >
              {submissionError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            {isSubmitting ? "Sending…" : "Send Message"}
          </button>
        </form>
      </div>
    </Section>
  );
}
