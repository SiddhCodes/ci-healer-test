import { add, multiply } from "./math";
import { formatUserBadge } from "./user";

export function buildUserSummary(
  id: number,
  name: string,
  email: string | undefined,
  baseScore: number,
  bonusScore: number,
): string {
  const totalScore = add(baseScore, multiply(bonusScore, 2));
  const profile = { id, name, email };
  const badge = formatUserBadge(profile);
  return `${badge} - Score: ${totalScore}`;
}
