import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';
import FormField from '../components/FormField';
import ErrorMessage from '../components/ErrorMessage';
import { usePageTitle } from '../hooks/usePageTitle';

interface LoginErrors {
  username?: string;
  password?: string;
}

function validateLogin(username: string, password: string): LoginErrors {
  usePageTitle('Login');
  const errors: LoginErrors = {};
  if (username.trim().length === 0) {
    errors.username = 'Enter your username.';
  }
  if (password.length === 0) {
    errors.password = 'Enter your password.';
  } else if (password.length < 6) {
    errors.password = 'The password must be at least 6 characters.';
  }
  return errors;
}

function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/recipes';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ username: false, password: false });
  const [submitting, setSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const errors = validateLogin(username, password);
  const isValid = Object.keys(errors).length === 0;

  // Already logged in: no need to see the form
  if (isAuthenticated && !submitting) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    setSubmitting(true);
    setLoginError(null);
    try {
      await login(username, password);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Login failed. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <section className="login">
      <h1>Login</h1>
      <p className="form-field__hint">
        Demo account: username <strong>chef</strong>, password <strong>recipe123</strong>. This is a
        simulated login for coursework only.
      </p>

      {loginError && <ErrorMessage message={loginError} />}

      <form onSubmit={handleSubmit} noValidate>
        <FormField id="username" label="Username" error={touched.username ? errors.username : undefined}>
          <input
            id="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setUsername(event.target.value)}
            onBlur={() => setTouched((previous) => ({ ...previous, username: true }))}
            aria-invalid={Boolean(touched.username && errors.username)}
            aria-describedby={touched.username && errors.username ? 'username-error' : undefined}
          />
        </FormField>

        <FormField id="password" label="Password" error={touched.password ? errors.password : undefined}>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)}
            onBlur={() => setTouched((previous) => ({ ...previous, password: true }))}
            aria-invalid={Boolean(touched.password && errors.password)}
            aria-describedby={touched.password && errors.password ? 'password-error' : undefined}
          />
        </FormField>

        <button type="submit" className="button" disabled={!isValid || submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;