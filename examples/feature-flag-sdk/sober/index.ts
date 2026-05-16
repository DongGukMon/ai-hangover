// 🧊 Sober Mode rewrite.
// See ./SOBER_REVIEW.md for the morning-after notes.

export type FlagConfig = {
  enabled: boolean;
  rolloutPercentage?: number;
};

export type FlagConfigMap = Record<string, FlagConfig>;

export function isEnabled(
  flags: FlagConfigMap,
  flagKey: string,
  userId: string,
): boolean {
  const flag = flags[flagKey];

  if (!flag?.enabled) {
    return false;
  }

  if (flag.rolloutPercentage === undefined) {
    return true;
  }

  assertValidRollout(flag.rolloutPercentage);

  const bucket = getDeterministicBucket(`${flagKey}:${userId}`);
  return bucket < flag.rolloutPercentage;
}

function assertValidRollout(value: number): void {
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    throw new Error(`Invalid rollout percentage: ${value}`);
  }
}

function getDeterministicBucket(input: string): number {
  let hash = 0;

  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }

  return hash % 100;
}
