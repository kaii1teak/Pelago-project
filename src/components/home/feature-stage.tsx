"use client";

import { Star } from "lucide-react";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import { LiveChange, LivePrice } from "@/components/live/live-price";
import { CoinLogo } from "@/components/ui/coin-logo";
import { PercentChange } from "@/components/ui/percent-change";
import { Price } from "@/components/ui/price";
import { useMarkets } from "@/lib/api/hooks";
import type { MarketCoin } from "@/lib/api/schemas";
import { COMPARE_PALETTE } from "@/lib/compare";
import { buildSparklinePath } from "@/lib/series";
import { cn } from "@/lib/utils";

// The chunk the heatmap section above already fetches.
const Treemap = dynamic(
  () => import("@/components/heatmap/treemap").then((module) => module.Treemap),
  { ssr: false },
);

/** Well-known assets whose lines actually move (the top of the list is half stablecoins). */
const SHOWN = ["bitcoin", "ethereum", "solana", "binancecoin", "ripple", "dogecoin"];
/** Violet, cyan, orange: the first colors a real comparison gets. */
const LINE_COLORS = [0, 7, 3].map((i) => `var(${COMPARE_PALETTE[i]!.token})`);

/** Each series as % change from its first point, all drawn on ONE scale (100 x 100 box). */
export function comparePaths(series: readonly (readonly number[])[]): string[] {
  const changes = series.map((s) => s.map((v) => (v / s[0]! - 1) * 100));
  const all = changes.flat().filter(Number.isFinite);
  const min = Math.min(...all);
  const range = Math.max(...all) - min || 1;
  return changes.map((points) =>
    points.length < 2 || !points.every(Number.isFinite)
      ? ""
      : `M${points
          .map(
            (v, i) =>
              `${((i / (points.length - 1)) * 100).toFixed(2)} ${(96 - ((v - min) / range) * 92).toFixed(2)}`,
          )
          .join(" L")}`,
  );
}

function Rows({ coins, starred }: { coins: MarketCoin[]; starred?: boolean }) {
  return (
    <ul>
      {coins.map((coin) => (
        <li
          key={coin.id}
          className="flex h-14 items-center gap-3 border-b border-primary px-4 last:border-b-0"
        >
          {starred && <Star className="size-4 shrink-0 fill-current text-primary" />}
          <CoinLogo src={coin.image} name={coin.name} size={24} />
          <span className="min-w-0 flex-1 truncate text-body-md text-primary">
            {coin.name}
          </span>
          <LivePrice coin={coin} className="text-mono-sm text-primary" />
          <LiveChange coin={coin} className="text-mono-sm max-sm:hidden" />
        </li>
      ))}
    </ul>
  );
}

/** One picture: a wide card, and a smaller one in front that hangs over one of its sides. */
function Scene({
  active,
  side = "left",
  back,
  front,
}: {
  active: boolean;
  /** Where the front card hangs. Left for charts: their latest values are on the right. */
  side?: "left" | "right";
  back: React.ReactNode;
  front: React.ReactNode;
}) {
  const layer =
    "absolute overflow-hidden surface-card transition-transform ease-standard";
  return (
    <div
      className={cn(
        "absolute inset-4 transition-opacity duration-slow ease-standard",
        !active && "opacity-0",
      )}
    >
      <div
        className={cn(
          layer,
          "inset-y-0 duration-slow",
          side === "left" ? "right-0 left-[8%]" : "right-[8%] left-0",
          !active && "translate-y-2",
        )}
      >
        {back}
      </div>
      {/* Travels further and takes longer than the card behind it: that is the depth. */}
      <div
        className={cn(
          layer,
          "top-[34%] w-3/5 duration-slower sm:w-1/2",
          side === "left" ? "left-0" : "right-0",
          !active && "translate-y-6",
        )}
      >
        {front}
      </div>
    </div>
  );
}

/**
 * The product itself, in layers, beside the features list: one picture per feature, with the
 * real numbers from the markets list the page already holds. Decorative (hidden from screen
 * readers, out of the Tab order): the list says the same in words, and links to the pages.
 */
export function FeatureStage({
  active,
  className,
}: {
  active: number;
  className?: string;
}) {
  const { data } = useMarkets();
  const coins = useMemo(
    () => SHOWN.flatMap((id) => data?.find((coin) => coin.id === id) ?? []),
    [data],
  );
  const lead = coins[0];
  const compared = coins.slice(0, LINE_COLORS.length);
  const area = useMemo(
    () => buildSparklinePath(lead?.sparkline ?? [], { height: 100, pad: 6 }),
    [lead],
  );

  return (
    // -m-4 here and inset-4 on the scenes: room for the shadows, which the mask would cut.
    <div
      aria-hidden="true"
      inert
      className={cn("relative -m-4 h-96 fade-bottom select-none", className)}
    >
      {!data || !lead ? (
        <div className="absolute inset-4 surface-card" />
      ) : (
        <>
          <Scene
            active={active === 0}
            back={
              <div className="h-full p-2 [&_.heat-box]:h-full [&_.heat-frame]:h-full!">
                <Treemap
                  coins={data}
                  period="24h"
                  size="cap"
                  universe={16}
                  density="compact"
                />
              </div>
            }
            front={<Rows coins={coins} />}
          />
          <Scene
            active={active === 1}
            back={
              <div className="flex h-full flex-col">
                <div className="flex items-center gap-3 p-4">
                  <CoinLogo src={lead.image} name={lead.name} size={32} />
                  <span className="flex-1 text-heading-sm text-primary">{lead.name}</span>
                  <span className="label-mono text-muted">7 days</span>
                </div>
                {area && (
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="min-h-0 w-full flex-1 text-primary"
                  >
                    <path d={area.area} fill="currentColor" className="opacity-5" />
                    <path
                      d={area.line}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}
              </div>
            }
            front={
              <div className="space-y-4 p-4">
                <div className="space-y-2">
                  <LivePrice coin={lead} className="block text-heading-md text-primary" />
                  {/* Seven days, like the line behind it. */}
                  <PercentChange value={lead.change7d} className="text-mono-sm" />
                </div>
                <dl className="space-y-2 border-t border-primary pt-4 text-body-sm">
                  {(
                    [
                      ["Market cap", lead.marketCap],
                      ["Volume, 24h", lead.volume24h],
                    ] as const
                  ).map(([name, value]) => (
                    <div key={name} className="flex justify-between gap-2">
                      <dt className="text-muted">{name}</dt>
                      <dd>
                        <Price
                          value={value}
                          compact
                          className="text-mono-sm text-primary"
                        />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            }
          />
          <Scene
            active={active === 2}
            back={
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="size-full p-4"
              >
                {comparePaths(compared.map((coin) => coin.sparkline)).map((d, i) => (
                  <path
                    key={compared[i]!.id}
                    d={d}
                    fill="none"
                    stroke={LINE_COLORS[i]}
                    strokeWidth={2}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>
            }
            front={
              <ul className="space-y-3 p-4">
                <li className="label-mono text-muted">Change, 7 days</li>
                {compared.map((coin, i) => (
                  <li key={coin.id} className="flex items-center gap-3">
                    <span
                      className="h-5 w-1 shrink-0"
                      style={{ backgroundColor: LINE_COLORS[i] }}
                    />
                    <span className="min-w-0 flex-1 truncate text-body-md text-primary">
                      {coin.name}
                    </span>
                    <PercentChange value={coin.change7d} className="text-mono-sm" />
                  </li>
                ))}
              </ul>
            }
          />
          <Scene
            active={active === 3}
            side="right"
            back={<Rows coins={coins} starred />}
            front={
              <div className="space-y-3 p-4">
                <div className="flex items-center gap-3">
                  <CoinLogo src={lead.image} name={lead.name} size={32} />
                  <span className="min-w-0 flex-1 truncate text-heading-sm text-primary">
                    {lead.name}
                  </span>
                  <Star className="size-5 fill-current text-primary" />
                </div>
                <p className="text-body-sm text-secondary">Saved in this browser.</p>
              </div>
            }
          />
        </>
      )}
    </div>
  );
}
