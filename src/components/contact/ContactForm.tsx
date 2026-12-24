"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactFormSchema } from "@/lib/validation";
import type { ContactApiResponse } from "@/types";
import { cn } from "@/lib/utils";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  service: string;
  budget: string;
  message: string;
  website: string; // honeypot
}

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  service: "",
  budget: "",
  message: "",
  website: "",
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      const nextErrors: FieldErrors = {};
      (Object.keys(flattened) as Array<keyof FormValues>).forEach((key) => {
        const firstMsg = flattened[key]?.[0];
        if (firstMsg) nextErrors[key] = firstMsg;
      });
      setFieldErrors(nextErrors);
      setStatusMessage({
        type: "error",
        text: "Please review the highlighted fields before submitting your inquiry.",
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          const serverErrors: FieldErrors = {};
          (Object.keys(data.fieldErrors) as Array<keyof FormValues>).forEach((key) => {
            const firstMsg = data.fieldErrors?.[key]?.[0];
            if (firstMsg) serverErrors[key] = firstMsg;
          });
          setFieldErrors(serverErrors);
        }
        setStatusMessage({
          type: "error",
          text:
            data.message ||
            "We could not submit your inquiry right now. Please try again later.",
        });
        return;
      }

      setValues(initialValues);
      setStatusMessage({
        type: "success",
        text:
          data.message ||
          "Thank you for reaching out. Your inquiry has been sent successfully.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your inquiry. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-lg border bg-bg-primary/90 px-3.5 py-2.5 text-sm text-ink-light placeholder:text-ink-dim transition-colors focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/20";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-dark rounded-2xl p-6 sm:p-8"
      aria-label="Project inquiry form"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-ink-light">Send an Inquiry</h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Share a brief overview of your requirements. Fields marked with{" "}
          <span className="text-sky">*</span> are required.
        </p>
      </div>

      {/* Honeypot Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-ink-light">
            Full Name <span className="text-sky">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
            placeholder="Your full name"
            className={cn(
              inputBase,
              fieldErrors.fullName ? "border-red-400" : "border-[rgba(148,163,184,0.2)]"
            )}
          />
          {fieldErrors.fullName ? (
            <p id="fullName-error" className="mt-1.5 text-xs font-medium text-red-400">
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink-light">
            Email Address <span className="text-sky">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            placeholder="you@company.com"
            className={cn(
              inputBase,
              fieldErrors.email ? "border-red-400" : "border-[rgba(148,163,184,0.2)]"
            )}
          />
          {fieldErrors.email ? (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-red-400">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink-light">
            Phone Number <span className="text-sky">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
            placeholder="+91 / +1 phone number"
            className={cn(
              inputBase,
              fieldErrors.phone ? "border-red-400" : "border-[rgba(148,163,184,0.2)]"
            )}
          />
          {fieldErrors.phone ? (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-400">
              {fieldErrors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-ink-light">
            Company Name <span className="font-normal text-ink-dim">(optional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={values.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
            placeholder="Your company or organization"
            className={cn(inputBase, "border-[rgba(148,163,184,0.2)]")}
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-ink-light">
            Service Required <span className="text-sky">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={values.service}
            onChange={(e) => handleChange("service", e.target.value)}
            aria-invalid={Boolean(fieldErrors.service)}
            aria-describedby={fieldErrors.service ? "service-error" : undefined}
            className={cn(
              inputBase,
              fieldErrors.service ? "border-red-400" : "border-[rgba(148,163,184,0.2)]",
              !values.service && "text-ink-dim"
            )}
          >
            <option value="" className="bg-bg-secondary text-ink-muted">
              Select a service
            </option>
            {siteConfig.serviceDropdownOptions.map((service) => (
              <option key={service} value={service} className="bg-bg-secondary text-ink-light">
                {service}
              </option>
            ))}
          </select>
          {fieldErrors.service ? (
            <p id="service-error" className="mt-1.5 text-xs font-medium text-red-400">
              {fieldErrors.service}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-ink-light">
            Project Budget <span className="font-normal text-ink-dim">(optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={(e) => handleChange("budget", e.target.value)}
            className={cn(
              inputBase,
              "border-[rgba(148,163,184,0.2)]",
              !values.budget && "text-ink-dim"
            )}
          >
            <option value="" className="bg-bg-secondary text-ink-muted">
              Select estimated budget
            </option>
            {siteConfig.budgetOptions.map((group) => (
              <optgroup
                key={group.group}
                label={group.group}
                className="bg-bg-secondary text-ink-light"
              >
                {group.options.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-bg-secondary text-ink-light"
                  >
                    {option}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="block text-sm font-medium text-ink-light">
          Project Details <span className="text-sky">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "message-error" : undefined}
          placeholder="Tell us about your project goals, features you need, and preferred timeline..."
          className={cn(
            inputBase,
            "resize-y",
            fieldErrors.message ? "border-red-400" : "border-[rgba(148,163,184,0.2)]"
          )}
        />
        {fieldErrors.message ? (
          <p id="message-error" className="mt-1.5 text-xs font-medium text-red-400">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {statusMessage ? (
        <div
          role={statusMessage.type === "error" ? "alert" : "status"}
          className={cn(
            "mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm",
            statusMessage.type === "success"
              ? "border-sky/40 bg-sky/10 text-ink-light"
              : "border-red-400/35 bg-red-500/10 text-red-200"
          )}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
          )}
          <span className="leading-relaxed">{statusMessage.text}</span>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_0_0_1px_rgba(99,102,241,0.5),0_10px_28px_-10px_rgba(99,102,241,0.75)] transition-all duration-200 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Inquiry...
            </>
          ) : (
            <>
              Send Inquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="text-xs text-ink-dim">
          Protected with server-side validation, honeypot, and rate limiting.
        </p>
      </div>
    </form>
  );
}
