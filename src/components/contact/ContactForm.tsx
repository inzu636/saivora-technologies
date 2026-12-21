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
    "mt-1.5 w-full rounded-lg border bg-pearl px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-surface rounded-2xl p-6 sm:p-8"
      aria-label="Project inquiry form"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-ink">Send an Inquiry</h2>
        <p className="mt-1.5 text-sm text-muted">
          Share a brief overview of your requirements. Fields marked with{" "}
          <span className="text-red-600">*</span> are required.
        </p>
      </div>

      {/* Honeypot Field (hidden from real users) */}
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
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-ink">
            Full Name <span className="text-red-600">*</span>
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
              fieldErrors.fullName ? "border-red-500" : "border-border-soft"
            )}
          />
          {fieldErrors.fullName ? (
            <p id="fullName-error" className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            Email Address <span className="text-red-600">*</span>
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
              fieldErrors.email ? "border-red-500" : "border-border-soft"
            )}
          />
          {fieldErrors.email ? (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-ink">
            Phone Number <span className="text-red-600">*</span>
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
              fieldErrors.phone ? "border-red-500" : "border-border-soft"
            )}
          />
          {fieldErrors.phone ? (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.phone}
            </p>
          ) : null}
        </div>

        {/* Company Name (optional) */}
        <div>
          <label htmlFor="companyName" className="block text-sm font-semibold text-ink">
            Company Name <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={values.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
            placeholder="Your company or organization"
            className={cn(inputBase, "border-border-soft")}
          />
        </div>

        {/* Service Required */}
        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-ink">
            Service Required <span className="text-red-600">*</span>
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
              fieldErrors.service ? "border-red-500" : "border-border-soft",
              !values.service && "text-muted"
            )}
          >
            <option value="">Select a service</option>
            {siteConfig.serviceDropdownOptions.map((service) => (
              <option key={service} value={service} className="text-ink">
                {service}
              </option>
            ))}
          </select>
          {fieldErrors.service ? (
            <p id="service-error" className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.service}
            </p>
          ) : null}
        </div>

        {/* Project Budget (optional) */}
        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-ink">
            Project Budget <span className="font-normal text-muted">(optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={(e) => handleChange("budget", e.target.value)}
            className={cn(
              inputBase,
              "border-border-soft",
              !values.budget && "text-muted"
            )}
          >
            <option value="">Select estimated budget</option>
            {siteConfig.budgetOptions.map((group) => (
              <optgroup key={group.group} label={group.group} className="text-ink">
                {group.options.map((option) => (
                  <option key={option} value={option} className="text-ink">
                    {option}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="mt-5">
        <label htmlFor="message" className="block text-sm font-semibold text-ink">
          Project Details / Message <span className="text-red-600">*</span>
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
            fieldErrors.message ? "border-red-500" : "border-border-soft"
          )}
        />
        {fieldErrors.message ? (
          <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {/* Status Alert */}
      {statusMessage ? (
        <div
          role={statusMessage.type === "error" ? "alert" : "status"}
          className={cn(
            "mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm",
            statusMessage.type === "success"
              ? "border-teal/40 bg-teal/10 text-navy"
              : "border-red-200 bg-red-50 text-red-800"
          )}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          )}
          <span className="leading-relaxed">{statusMessage.text}</span>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-pearl transition-all duration-200 hover:bg-navy-light disabled:cursor-not-allowed disabled:opacity-65 shadow-[0_8px_20px_-10px_rgba(20,36,58,0.55)]"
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

        <p className="text-xs text-muted">
          Protected with server-side validation and spam filtering.
        </p>
      </div>
    </form>
  );
}
