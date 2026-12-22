import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { useAuthStore } from '../store/authStore';
import ProtectedRoute from './ProtectedRoute';

function renderAtPrivatePage() {
  return render(
    <MemoryRouter initialEntries={['/private']}>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/private" element={<p>Private page</p>} />
        </Route>
        <Route path="/login" element={<p>Login page</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  useAuthStore.setState({ token: null, user: null, expiresAt: null });
  sessionStorage.clear();
});

describe('ProtectedRoute', () => {
  it('redirects to the login page when logged out', () => {
    renderAtPrivatePage();

    expect(screen.getByText('Login page')).toBeInTheDocument();
    expect(screen.queryByText('Private page')).not.toBeInTheDocument();
  });

  it('shows the page when the user is logged in', () => {
    useAuthStore.setState({
      token: 'demo-token',
      user: { username: 'chef', displayName: 'Demo Chef' },
      expiresAt: Date.now() + 60_000,
    });

    renderAtPrivatePage();

    expect(screen.getByText('Private page')).toBeInTheDocument();
  });

  it('redirects and clears an expired session', async () => {
    useAuthStore.setState({
      token: 'old-token',
      user: { username: 'chef', displayName: 'Demo Chef' },
      expiresAt: Date.now() - 1000,
    });

    renderAtPrivatePage();

    expect(screen.getByText('Login page')).toBeInTheDocument();
    await waitFor(() => expect(useAuthStore.getState().token).toBeNull());
  });
});