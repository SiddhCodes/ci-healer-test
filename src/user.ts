export interface UserProfile {
  id: number;
  name: string;
  email: string | undefined;
}

export function formatUserBadge(user: UserProfile): string {
  return `${user.name} <${user.email}> (#${user.id})`;
}
