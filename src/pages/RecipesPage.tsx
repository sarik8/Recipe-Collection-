import { useRecipes } from '../hooks/useRecipes';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import RecipeCard from '../components/RecipeCard';

function RecipesPage() {
  const { recipes, loading, error, reload } = useRecipes();

  return (
    <section>
      <h1>All recipes</h1>
      {loading && <Loader message="Loading recipes..." />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {!loading && !error && recipes.length === 0 && (
        <EmptyState title="No recipes yet" message="Add your first recipe to get started." />
      )}
      {!loading && !error && recipes.length > 0 && (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </section>
  );
}

export default RecipesPage;