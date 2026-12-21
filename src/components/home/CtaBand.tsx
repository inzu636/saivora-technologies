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
    <section className="bg-pearl py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-navy-grid relative overflow-hidden rounded-3xl border border-white/10 px-6 py-14 text-center shadow-[0_24px_64px_-28px_rgba(20,36,58,0.55)] sm:px-12 sm:py-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/35 bg-teal/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#75E8DF]">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
              {eyebrow}
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold leading-tight text-pearl sm:text-4xl">
              {heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {description}
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink href={buttonHref} variant="primary" size="lg">
                {buttonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
