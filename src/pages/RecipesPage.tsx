import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRecipes } from '../hooks/useRecipes';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';
import { defaultFilters, filterRecipes, hasActiveFilters } from '../utils/filterRecipes';
import type { RecipeFilterState } from '../utils/filterRecipes';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import RecipeCard from '../components/RecipeCard';
import RecipeFilters from '../components/RecipeFilters';
import Notice from '../components/Notice';
import { usePageTitle } from '../hooks/usePageTitle';

function RecipesPage() {
  usePageTitle('Recipes');
  const { recipes, loading, error, reload } = useRecipes();
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;

  const [filters, setFilters] = useState<RecipeFilterState>(defaultFilters);
  const visibleRecipes = useMemo(() => filterRecipes(recipes, filters), [recipes, filters]);

  const ready = !loading && !error;

  return (
    <section>
      <div className="page-heading">
        <h1>All recipes</h1>
        {isAuthenticated && (
          <Link to="/recipes/new" className="button">
            Add recipe
          </Link>
        )}
      </div>

      {notice && <Notice message={notice} />}
      {loading && <Loader message="Loading recipes..." />}
      {error && <ErrorMessage message={error} onRetry={reload} />}

      {ready && recipes.length === 0 && (
        <EmptyState title="No recipes yet" message="There are no recipes in the collection.">
          {isAuthenticated && (
            <Link to="/recipes/new" className="button">
              Add recipe
            </Link>
          )}
        </EmptyState>
      )}

      {ready && recipes.length > 0 && (
        <>
          <RecipeFilters filters={filters} onChange={setFilters} />
          <p className="results-count" role="status">
            Showing {visibleRecipes.length} of {recipes.length} recipes
          </p>

          {visibleRecipes.length === 0 ? (
            <EmptyState title="No matching recipes" message="Try a different search or filter.">
              {hasActiveFilters(filters) && (
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => setFilters(defaultFilters)}
                >
                  Clear filters
                </button>
              )}
            </EmptyState>
          ) : (
            <div className="recipe-grid">
              {visibleRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} headingLevel={2} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default RecipesPage;