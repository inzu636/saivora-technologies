import type { Metadata } from "next";
import { ArrowLeft, Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "404 – Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="bg-navy-grid flex min-h-[70vh] items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-teal/35 bg-teal/12 text-[#75E8DF]">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 font-heading text-sm font-bold uppercase tracking-[0.22em] text-teal">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-pearl sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          The page you are looking for may have been moved, renamed, or does not exist.
          Let&apos;s get you back to the right place.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-dark" size="lg">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
