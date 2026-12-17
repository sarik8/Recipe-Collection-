import { Link, useLocation } from 'react-router-dom';
import { useRecipes } from '../hooks/useRecipes';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import RecipeCard from '../components/RecipeCard';
import Notice from '../components/Notice';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';

function RecipesPage() {
  const { recipes, loading, error, reload } = useRecipes();
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;
  const isAuthenticated = useAuthStore(selectIsAuthenticated);

  return (
    <section>
      <div className="page-heading">
        <h1>All recipes</h1>
        <Link to="/recipes/new" className="button">
          Add recipe
        </Link>
      </div>
      {notice && <Notice message={notice} />}
      {loading && <Loader message="Loading recipes..." />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {!loading && !error && recipes.length === 0 && (
        <EmptyState title="No recipes yet" message="Add your first recipe to get started.">
          <Link to="/recipes/new" className="button">
            Add recipe
          </Link>
        </EmptyState>
      )}
      {!loading && !error && recipes.length > 0 && (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
      {isAuthenticated && (
        <div className="form-actions">
          <Link to="/recipes/favourites" className="button button--secondary">
            View favourites
          </Link>
        </div>
      )}
    </section>
  );
}

export default RecipesPage;
