import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

interface CtaBandProps {
  eyebrow?: string;
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref?: string;
}

export function CtaBand({
  eyebrow = "Start a Conversation",
  heading,
  description,
  buttonLabel,
  buttonHref = "/contact",
}: CtaBandProps) {
  return (
    <section className="bg-bg-primary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="gradient-border-panel overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[1.5rem] opacity-60"
              style={{
                background:
                  "radial-gradient(ellipse 55% 65% at 50% 0%, rgba(99,102,241,0.22), transparent 70%)",
              }}
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(56,189,248,0.28)] bg-sky/[0.08] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
                {eyebrow}
              </span>
              <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold leading-tight text-ink-light sm:text-4xl">
                {heading}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
                {description}
              </p>
              <div className="mt-8 flex justify-center">
                <ButtonLink href={buttonHref} variant="primary" size="lg">
                  {buttonLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
