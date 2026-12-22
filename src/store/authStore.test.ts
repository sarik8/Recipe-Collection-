import { beforeEach, describe, expect, it, vi } from 'vitest';
import { login as loginRequest } from '../services/authService';
import { selectIsAuthenticated, useAuthStore } from './authStore';

vi.mock('../services/authService', () => ({ login: vi.fn() }));

const fakeSession = {
  token: 'demo-token-123',
  user: { username: 'chef', displayName: 'Demo Chef' },
  expiresAt: Date.now() + 30 * 60 * 1000,
};

beforeEach(() => {
  useAuthStore.setState({ token: null, user: null, expiresAt: null });
  sessionStorage.clear();
  vi.mocked(loginRequest).mockReset();
});

describe('authStore', () => {
  it('starts logged out', () => {
    expect(selectIsAuthenticated(useAuthStore.getState())).toBe(false);
  });

  it('stores the session after a successful login', async () => {
    vi.mocked(loginRequest).mockResolvedValue(fakeSession);

    await useAuthStore.getState().login('chef', 'recipe123');

    const state = useAuthStore.getState();
    expect(state.token).toBe('demo-token-123');
    expect(state.user?.displayName).toBe('Demo Chef');
    expect(selectIsAuthenticated(state)).toBe(true);
  });

  it('stays logged out when the login fails', async () => {
    vi.mocked(loginRequest).mockRejectedValue(new Error('Incorrect username or password.'));

    await expect(useAuthStore.getState().login('chef', 'wrong')).rejects.toThrow(
      'Incorrect username or password.',
    );

    expect(useAuthStore.getState().token).toBeNull();
  });

  it('clears the session on logout', async () => {
    vi.mocked(loginRequest).mockResolvedValue(fakeSession);
    await useAuthStore.getState().login('chef', 'recipe123');

    useAuthStore.getState().logout();

    const state = useAuthStore.getState();
    expect(state.token).toBeNull();
    expect(state.user).toBeNull();
    expect(selectIsAuthenticated(state)).toBe(false);
  });

  it('treats an expired token as not authenticated', () => {
    const expired = { token: 'old-token', expiresAt: Date.now() - 1000 };
    expect(selectIsAuthenticated(expired)).toBe(false);
  });
});