import { describe, it, expect, beforeEach } from 'vitest';
import { tokenStorage } from './tokenStorage';

describe('tokenStorage', () => {
  beforeEach(() => localStorage.clear());

  it('returns null for all getters when storage is empty', () => {
    expect(tokenStorage.getToken()).toBeNull();
    expect(tokenStorage.getRefreshToken()).toBeNull();
    expect(tokenStorage.getUsername()).toBeNull();
    expect(tokenStorage.getRoles()).toEqual([]);
  });

  it('setSession stores token, refreshToken, username, and roles', () => {
    tokenStorage.setSession('access-tok', 'refresh-tok', 'diego', [1, 3]);

    expect(tokenStorage.getToken()).toBe('access-tok');
    expect(tokenStorage.getRefreshToken()).toBe('refresh-tok');
    expect(tokenStorage.getUsername()).toBe('diego');
    expect(tokenStorage.getRoles()).toEqual([1, 3]);
  });

  it('clear removes all stored values', () => {
    tokenStorage.setSession('a', 'b', 'u', [2]);
    tokenStorage.clear();

    expect(tokenStorage.getToken()).toBeNull();
    expect(tokenStorage.getRefreshToken()).toBeNull();
    expect(tokenStorage.getUsername()).toBeNull();
    expect(tokenStorage.getRoles()).toEqual([]);
  });

  it('getRoles returns [] when stored JSON is invalid', () => {
    localStorage.setItem('sns_roles', '{not-valid-json}');
    expect(tokenStorage.getRoles()).toEqual([]);
  });

  it('setSession overwrites a previous session', () => {
    tokenStorage.setSession('old', 'old-r', 'old-user', [2]);
    tokenStorage.setSession('new', 'new-r', 'new-user', [1]);

    expect(tokenStorage.getToken()).toBe('new');
    expect(tokenStorage.getUsername()).toBe('new-user');
    expect(tokenStorage.getRoles()).toEqual([1]);
  });
});
