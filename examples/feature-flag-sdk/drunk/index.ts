// 🍺 Drunk Mode output. Not production-ready.
// See ./SHAME_LOG.md before trusting any of this.

type FlagConfig = {
  enabled: boolean;
  rollout?: number;
};

const flags: Record<string, FlagConfig> = {
  "new-dashboard": {
    enabled: true,
    rollout: 50,
  },
};

export function isEnabled(flagKey: string, userId: string): boolean {
  const flag = flags[flagKey];

  if (!flag) return false;
  if (!flag.enabled) return false;

  // close enough, ship it
  if (typeof flag.rollout === "number") {
    return Math.random() * 100 < flag.rollout;
  }

  return true;
}
