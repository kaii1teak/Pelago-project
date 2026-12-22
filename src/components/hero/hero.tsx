import Link from "next/link";
import { StatsStrip } from "@/components/home/stats-strip";
import { LogoMark } from "@/components/layout/wordmark";
import { buttonVariants } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";

const USES = [
  "For live prices",
  "For clear charts",
  "For the whole market at once",
  "For side-by-side comparison",
];

/**
 * Three zones: the headline on the left, the brand mark in the middle, a stack of mono
 * labels on the right (the last two only where there is room). Plain server-rendered HTML,
 * so it paints with the first response. Its height is the viewport below the header, with
 * the market numbers at its bottom edge so they're above the fold.
 */
export function Hero() {
  return (
    <section className="page-container flex min-h-hero flex-col pb-6">
      <div className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[minmax(0,5fr)_auto_minmax(0,3fr)]">
        <div>
          <SectionLabel>Live crypto markets</SectionLabel>
          <h1 className="mt-3 text-heading-3xl text-primary">The market, in motion.</h1>
          <p className="mt-6 max-w-md text-body-lg text-secondary">
            Live prices, clear charts and side-by-side comparisons for the assets that
            matter, in one fast, focused dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/markets" className={buttonVariants({ size: "lg" })}>
              Explore markets
            </Link>
            <Link
              href="/compare"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Compare assets
            </Link>
          </div>
        </div>
        <LogoMark className="hidden size-40 text-primary mark-shadow lg:block xl:size-56" />
        <ul className="hidden space-y-3 justify-self-end lg:block">
          {USES.map((use) => (
            <li key={use} className="label-mono font-medium text-primary">
              {use}
            </li>
          ))}
        </ul>
      </div>
      <StatsStrip />
    </section>
  );
}
