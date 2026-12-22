import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { login as loginRequest } from '../services/authService';
import { useAuthStore } from '../store/authStore';
import LoginPage from './LoginPage';

vi.mock('../services/authService', () => ({ login: vi.fn() }));

const renderLogin = () =>
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  );

beforeEach(() => {
  useAuthStore.setState({ token: null, user: null, expiresAt: null });
  sessionStorage.clear();
  vi.mocked(loginRequest).mockReset();
});

describe('LoginPage', () => {
  it('disables the button until the form is valid', async () => {
    const user = userEvent.setup();
    renderLogin();
    const button = screen.getByRole('button', { name: 'Log in' });
    expect(button).toBeDisabled();

    await user.type(screen.getByLabelText('Username'), 'chef');
    await user.type(screen.getByLabelText('Password'), 'recipe123');

    expect(button).toBeEnabled();
  });

  it('shows field-level errors after leaving a field', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByLabelText('Username'));
    await user.type(screen.getByLabelText('Password'), '123');
    await user.tab();

    expect(screen.getByText('Enter your username.')).toBeInTheDocument();
    expect(screen.getByText('The password must be at least 6 characters.')).toBeInTheDocument();
  });

  it('shows an error message when the login fails', async () => {
    vi.mocked(loginRequest).mockRejectedValue(new Error('Incorrect username or password.'));
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText('Username'), 'chef');
    await user.type(screen.getByLabelText('Password'), 'wrongpass');
    await user.click(screen.getByRole('button', { name: 'Log in' }));

    expect(await screen.findByText('Incorrect username or password.')).toBeInTheDocument();
  });
});