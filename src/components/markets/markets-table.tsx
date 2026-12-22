import { AnimatePresence } from "motion/react";
import type { MarketCoin } from "@/lib/api/schemas";
import type { SortDir, SortKey } from "@/lib/markets-table";
import { cn } from "@/lib/utils";
import { CoinRow } from "./coin-row";
import { SortHeader } from "./sort-header";

export function MarketsTable({
  rows,
  sort,
  dir,
  onSort,
  busy = false,
  caption = "Cryptocurrencies by market cap. Column headers are buttons that sort the table.",
}: {
  rows: readonly MarketCoin[];
  sort: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
  /** Showing the previous results while a new filter loads. */
  busy?: boolean;
  /** Screen-reader description of the table. */
  caption?: string;
}) {
  const header = { activeKey: sort, dir, onSort } as const;

  return (
    <div
      className={cn(
        // relative: keeps the cells' screen-reader-only text inside this scroller.
        "relative overflow-x-auto transition-opacity duration-base ease-standard",
        busy && "opacity-60",
      )}
      aria-busy={busy}
    >
      <table className="w-full min-w-[20rem] border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-primary">
          <tr>
            <th scope="col" className="w-10 py-3 sm:w-12 sm:pl-2">
              <span className="sr-only">Watch</span>
            </th>
            <SortHeader
              label="#"
              sortKey="rank"
              align="left"
              className="hidden w-12 sm:table-cell"
              {...header}
            />
            <SortHeader
              label="Name"
              sortKey="name"
              align="left"
              className="max-sm:px-1.5"
              {...header}
            />
            <SortHeader
              label="Price"
              sortKey="price"
              className="max-sm:px-1.5"
              {...header}
            />
            <SortHeader
              label="1h"
              sortKey="change1h"
              className="hidden lg:table-cell"
              {...header}
            />
            <SortHeader
              label="24h"
              sortKey="change24h"
              className="max-sm:pr-2 max-sm:pl-1.5"
              {...header}
            />
            <SortHeader
              label="7d"
              sortKey="change7d"
              className="hidden md:table-cell"
              {...header}
            />
            <SortHeader
              label="Market cap"
              sortKey="marketCap"
              className="hidden md:table-cell"
              {...header}
            />
            <SortHeader
              label="Volume (24h)"
              sortKey="volume"
              className="hidden lg:table-cell"
              {...header}
            />
            <th
              scope="col"
              className="hidden w-44 px-3 py-3 text-right label-mono font-normal text-muted lg:table-cell"
            >
              Last 7 days
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Rows that leave (a removed star, a narrower search) fade out. Whether a row
              animates IN is the row's own call (CoinRow): not when it hydrates server HTML. */}
          <AnimatePresence>
            {rows.map((coin, index) => (
              <CoinRow key={coin.id} coin={coin} index={index} />
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}
