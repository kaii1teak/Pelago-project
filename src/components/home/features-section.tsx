"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { FeatureStage } from "@/components/home/feature-stage";
import { buttonVariants } from "@/components/ui/button";
import { RowIndex } from "@/components/ui/row-index";
import { SectionHeading } from "@/components/ui/section-heading";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    title: "Live, without the noise",
    body: "Prices refresh every minute through a cached, rate-limit-aware API layer, so the numbers stay current without hammering the source.",
    href: "/markets",
    cta: "Open the markets",
  },
  {
    title: "Charts built for reading",
    body: "Switch between line and candle views across 24 hours, 7 days, 30 days and a full year, with clear detail on hover.",
    href: "/markets",
    cta: "Browse assets",
  },
  {
    title: "Compare on equal footing",
    body: "Put up to four assets on one chart as percentage change from the same starting point, with their stats side by side.",
    href: "/compare",
    cta: "Compare assets",
  },
  {
    title: "A watchlist that remembers",
    body: "Star assets anywhere. Your list lives in your browser with live prices. No account, no sign-up.",
    href: "/watchlist",
    cta: "View your watchlist",
  },
] as const;

/**
 * Features as an index list. On large screens the section is a tall scroll
 * track holding a sticky panel: as you scroll through the track the active item
 * changes (native scroll, nothing is hijacked), and each item is also a button
 * that scrolls to its step so it works from the keyboard. Below `lg` the same
 * list is a plain accordion, with CSS (not JS) providing the layout switch.
 */
export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  const reduceMotion = useReducedMotion();
  const [scrollActive, setScrollActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!isDesktop) return;
    const index = Math.floor(progress * FEATURES.length);
    setScrollActive(Math.min(FEATURES.length - 1, Math.max(0, index)));
  });

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const range = section.offsetHeight - window.innerHeight;
    // Aim for the middle of the item's band so it's unambiguously the active one.
    window.scrollTo({
      top: top + ((index + 0.5) / FEATURES.length) * range,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const activeIndex = isDesktop ? scrollActive : (mobileOpen ?? 0);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="features-heading"
      style={{ "--steps": FEATURES.length - 1 } as React.CSSProperties}
      className="lg:feature-track"
    >
      {/* The panel centers its content: the heading, then the list beside a picture of the
          product that follows the active item. On a short screen the heading drops to its
          phone size, or the pinned panel would not fit. */}
      <div className="page-container space-y-12 lg:sticky lg:top-stuck lg:flex lg:h-panel lg:flex-col lg:justify-center lg:gap-8 lg:space-y-0 [@media(max-height:46rem)]:[--fs-2xl:2.25rem] [@media(max-height:46rem)]:[--ls-2xl:-0.135rem]">
        <SectionHeading
          id="features-heading"
          size="display"
          label="Why Pelago"
          title="Everything you need, nothing you don't."
          description="A focused set of tools for following the market: fast, readable and honest about its data."
          action={
            <p className="hidden num text-mono-md text-muted lg:block" aria-hidden="true">
              [{String(activeIndex + 1).padStart(2, "0")}] / [
              {String(FEATURES.length).padStart(2, "0")}]
            </p>
          }
        />
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <FeatureStage active={activeIndex} className="lg:order-last lg:h-auto" />
          <ol className="border-t border-primary">
            {FEATURES.map((feature, i) => {
              const expanded = isDesktop ? scrollActive === i : mobileOpen === i;
              return (
                <li key={feature.title} className="border-b border-primary">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`feature-panel-${i}`}
                      onClick={() =>
                        isDesktop ? goTo(i) : setMobileOpen(expanded ? null : i)
                      }
                      // lg: the rows grow with the screen height, so the list fills more of the
                      // pinned panel (less empty space above and below it). Tune the 8svh.
                      className="flex min-h-20 w-full items-center justify-between gap-6 px-2 text-left lg:min-h-[clamp(3rem,8svh,6rem)] lg:px-0"
                    >
                      <span
                        className={cn(
                          "text-heading-md transition-colors duration-base ease-standard",
                          expanded ? "text-primary" : "text-muted",
                        )}
                      >
                        {feature.title}
                      </span>
                      <RowIndex n={i + 1} />
                    </button>
                  </h3>
                  <div
                    id={`feature-panel-${i}`}
                    role="region"
                    className={cn(
                      "grid transition-[grid-template-rows] duration-base ease-standard",
                      expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    {/* inert while collapsed: hidden content must not be reachable by Tab. */}
                    <div className="overflow-hidden" inert={!expanded}>
                      <div className="space-y-6 px-2 pb-8 lg:px-0">
                        <p className="max-w-xl text-body-lg text-secondary">
                          {feature.body}
                        </p>
                        <Link
                          href={feature.href}
                          className={buttonVariants({ size: "md" })}
                        >
                          {feature.cta}
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
