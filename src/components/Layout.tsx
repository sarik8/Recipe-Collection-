import { useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';

function Layout() {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  // After navigating to a new route, move keyboard focus to the main content
  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      mainRef.current?.focus();
    }
  }, [pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* preventDefault: with HashRouter a plain #anchor would be read as a route */}
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to main content
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <span className="site-header__brand">Recipe Collection</span>
          <nav aria-label="Main navigation">
            <ul className="nav-list">
              <li>
                <NavLink to="/" end>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/recipes">Recipes</NavLink>
              </li>
              {isAuthenticated ? (
                <>
                  <li className="nav-user">Signed in as {user?.displayName}</li>
                  <li>
                    <button type="button" className="nav-button" onClick={handleLogout}>
                      Log out
                    </button>
                  </li>
                </>
              ) : (
                <li>
                  <NavLink to="/login">Login</NavLink>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main-content" className="container" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>Recipe Collection · Changes are not saved after a page refresh.</p>
        </div>
      </footer>
    </>
  );
}

export default Layout;