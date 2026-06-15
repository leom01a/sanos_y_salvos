const TOKEN_KEY = 'sns_token';
const REFRESH_KEY = 'sns_refresh_token';
const USERNAME_KEY = 'sns_username';
const ROLES_KEY = 'sns_roles';

export const tokenStorage = {
  getToken: (): string | null => localStorage.getItem(TOKEN_KEY),
  getRefreshToken: (): string | null => localStorage.getItem(REFRESH_KEY),
  getUsername: (): string | null => localStorage.getItem(USERNAME_KEY),
  getRoles: (): number[] => {
    const raw = localStorage.getItem(ROLES_KEY);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as number[];
    } catch {
      return [];
    }
  },

  setSession: (token: string, refreshToken: string, username: string, roles: number[]): void => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(REFRESH_KEY, refreshToken);
    localStorage.setItem(USERNAME_KEY, username);
    localStorage.setItem(ROLES_KEY, JSON.stringify(roles));
  },

  clear: (): void => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(ROLES_KEY);
  },
};
