import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";

/** The page's one inverted card: the value scale flipped, to close on a strong note. */
export function CtaSection() {
  return (
    <Reveal className="page-container">
      <section
        aria-labelledby="cta-heading"
        className="flex flex-col gap-10 rounded-control bg-inverse p-6 text-inverse md:flex-row md:items-end md:justify-between md:p-10"
      >
        <div className="max-w-2xl space-y-3">
          <SectionLabel className="text-inverse">Get started</SectionLabel>
          <h2 id="cta-heading" className="text-heading-2xl">
            Start with the top 100.
          </h2>
          <p className="pt-2 text-body-lg opacity-80">
            Sort, filter and search every major asset, then follow the ones you care
            about.
          </p>
        </div>
        <Link
          href="/markets"
          className={cn(
            buttonVariants({ size: "lg" }),
            // The page's own colors: the primary button would vanish on the inverted card.
            "bg-primary text-primary outline-current hover:bg-tertiary active:bg-tertiary",
          )}
        >
          Open the markets
          <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    </Reveal>
  );
}
