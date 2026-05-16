// Illustrative tests for the Sober Mode rewrite.
// Written in a vitest-compatible style; this example has no test runner
// wired up, so these tests are documentation, not a CI gate.

import { describe, expect, it } from "vitest";
import { isEnabled, type FlagConfigMap } from "./index";

const flags: FlagConfigMap = {
  "new-dashboard": { enabled: true, rolloutPercentage: 50 },
  "full-rollout": { enabled: true },
  "kill-switch": { enabled: false, rolloutPercentage: 100 },
};

describe("isEnabled", () => {
  it("is stable per user for a given flag", () => {
    const first = isEnabled(flags, "new-dashboard", "user-42");
    const second = isEnabled(flags, "new-dashboard", "user-42");
    expect(first).toBe(second);
  });

  it("distributes different users across buckets", () => {
    const sample = Array.from({ length: 200 }, (_, i) =>
      isEnabled(flags, "new-dashboard", `user-${i}`),
    );
    const enabled = sample.filter(Boolean).length;
    expect(enabled).toBeGreaterThan(0);
    expect(enabled).toBeLessThan(sample.length);
  });

  it("returns false for missing flags", () => {
    expect(isEnabled(flags, "does-not-exist", "user-1")).toBe(false);
  });

  it("returns false for disabled flags regardless of rollout", () => {
    expect(isEnabled(flags, "kill-switch", "user-1")).toBe(false);
  });

  it("returns true when enabled with no rollout percentage", () => {
    expect(isEnabled(flags, "full-rollout", "user-1")).toBe(true);
  });

  it("throws on invalid rollout percentage", () => {
    const bad: FlagConfigMap = {
      broken: { enabled: true, rolloutPercentage: 150 },
    };
    expect(() => isEnabled(bad, "broken", "user-1")).toThrow(
      /Invalid rollout percentage/,
    );
  });
});
