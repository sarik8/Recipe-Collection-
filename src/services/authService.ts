import type { AuthSession } from '../types/auth';

const DEMO_USERNAME = 'chef';
const DEMO_PASSWORD = 'recipe123';
const SESSION_MINUTES = 30;
const DELAY_MS = 600;

export async function login(username: string, password: string): Promise<AuthSession> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));

  if (username.trim().toLowerCase() !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    // Same message for both cases, so it doesn't reveal which one was wrong
    throw new Error('Incorrect username or password.');
  }

  return {
    token: `demo-token-${crypto.randomUUID()}`,
    user: { username: DEMO_USERNAME, displayName: 'Demo Chef' },
    expiresAt: Date.now() + SESSION_MINUTES * 60 * 1000,
  };
}