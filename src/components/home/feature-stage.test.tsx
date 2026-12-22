import { describe, expect, it, vi } from "vitest";
import { queryKeys } from "@/lib/api/query-keys";
import { makeCoin } from "@/test/fixtures";
import { renderWithClient } from "@/test/render";
import { FeatureStage, comparePaths } from "./feature-stage";

vi.mock(
  "next/navigation",
  async () => (await import("@/test/navigation")).navigationMock,
);

describe("comparePaths", () => {
  it("draws every series as % change on one scale, from the same starting height", () => {
    // +10% and +20%: the second reaches the top, the first half way, whatever the prices are.
    const [a, b] = comparePaths([
      [100, 110],
      [1, 1.2],
    ]);
    expect(a).toBe("M0.00 96.00 L100.00 50.00");
    expect(b).toBe("M0.00 96.00 L100.00 4.00");
  });

  it("draws nothing for a series it can't measure, and still draws the others", () => {
    const paths = comparePaths([[], [5], [0, 1], [1, 2]]);
    expect(paths.slice(0, 3)).toEqual(["", "", ""]);
    expect(paths[3]).toBe("M0.00 96.00 L100.00 4.00");
  });
});

describe("FeatureStage", () => {
  it("is a picture only: hidden from screen readers and out of the Tab order", () => {
    const { container } = renderWithClient(<FeatureStage active={0} />, (client) =>
      client.setQueryData(queryKeys.markets(), [makeCoin({ id: "bitcoin" })]),
    );
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(container.firstElementChild).toHaveAttribute("inert");
    expect(container).toHaveTextContent("Bitcoin");
  });

  it("holds its place with a blank card while there are no numbers", () => {
    const { container } = renderWithClient(<FeatureStage active={0} />, (client) =>
      client.setQueryData(queryKeys.markets(), []),
    );
    expect(container.querySelectorAll(".surface-card")).toHaveLength(1);
  });
});
