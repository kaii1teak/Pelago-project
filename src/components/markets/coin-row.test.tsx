import { act } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { TooltipProvider } from "@/components/ui/tooltip";
import { markHydrated } from "@/lib/session-state";
import { makeCoin } from "@/test/fixtures";
import { CoinRow } from "./coin-row";

it("hydrates a server row as it is, even after the page around it has mounted", async () => {
  const table = (
    <TooltipProvider>
      <table>
        <tbody>
          <CoinRow coin={makeCoin({ id: "bitcoin", name: "Bitcoin" })} />
        </tbody>
      </table>
    </TooltipProvider>
  );
  const container = document.createElement("div");
  container.innerHTML = renderToString(table);
  document.body.append(container);

  // /markets has a loading.tsx, so its rows sit in a Suspense that hydrates after the
  // template around it has already run its effects.
  markHydrated();
  const errors = vi.spyOn(console, "error").mockImplementation(() => {});
  let root!: ReturnType<typeof hydrateRoot>;
  await act(async () => {
    root = hydrateRoot(container, table);
  });
  expect(errors).not.toHaveBeenCalled();

  act(() => root.unmount());
  container.remove();
  errors.mockRestore();
});
