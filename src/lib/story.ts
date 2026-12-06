export type Condition = { kind: 'always' } | { kind: 'flag'; flag: string };

export type Flags = Record<string, boolean>;

/** Pure unlock check so story rules stay testable and UI-free. */
export function isUnlocked(condition: Condition, flags: Flags): boolean {
  return condition.kind === 'always' || flags[condition.flag] === true;
}
