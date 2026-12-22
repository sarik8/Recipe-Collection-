import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <section>
      <h1>Page not found</h1>
      <p>Sorry, we couldn't find the page you were looking for.</p>
      <p>
        <Link to="/">Go back home</Link>
      </p>
    </section>
  );
}

export default NotFoundPage;