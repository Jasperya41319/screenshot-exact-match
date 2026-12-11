import { matchRoutes } from "react-router";
import { describe, expect, it } from "vitest";

import { routes } from "@/router";

// Match routes without running loaders or rendering: loaders need the network,
// which the test run lacks.
describe("App routing", () => {
  it.each(["/", "/auth", "/signup", "/app"])(
    "matches a page for %s instead of not found",
    (path) => {
      const matches = matchRoutes(routes, path);

      expect(matches?.at(-1)?.route.path).toBe(path);
    },
  );

  it("falls back to not found for unknown paths", () => {
    const matches = matchRoutes(routes, "/no-such-page");

    expect(matches?.at(-1)?.route.path).toBe("*");
  });
});
