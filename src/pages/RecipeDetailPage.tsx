import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useRecipe } from '../hooks/useRecipe';
import { useRecipeStore } from '../store/recipeStore';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmModal from '../components/ConfirmModal';
import Notice from '../components/Notice';
import { usePageTitle } from '../hooks/usePageTitle';

function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const recipeId = Number(id);
  const navigate = useNavigate();
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;

  const { recipe, loading, error } = useRecipe(Number.isNaN(recipeId) ? null : recipeId);
  usePageTitle(recipe ? recipe.title : 'Recipe');
  const removeRecipe = useRecipeStore((state) => state.removeRecipe);
  const toggleFavourite = useRecipeStore((state) => state.toggleFavourite);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);

  // Local UI state: only this page cares about it
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!recipe) return;
    setDeleting(true);
    setActionError(null);
    try {
      await removeRecipe(recipe.id);
      navigate('/recipes', { state: { notice: `"${recipe.title}" was deleted.` } });
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Could not delete the recipe.');
      setConfirmOpen(false);
      setDeleting(false);
    }
  };

  const handleToggleFavourite = async () => {
    if (!recipe) return;
    setActionError(null);
    try {
      await toggleFavourite(recipe.id);
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Could not update the favourite.');
    }
  };

  return (
    <section>
      <p>
        <Link to="/recipes">← Back to recipes</Link>
      </p>
      {notice && <Notice message={notice} />}
      {loading && <Loader message="Loading recipe..." />}
      {deleting && <Loader message="Deleting recipe..." />}
      {error && !deleting && <ErrorMessage message={error} />}
      {actionError && <ErrorMessage message={actionError} />}

      {!loading && !error && recipe && (
        <article>
          <h1>{recipe.title}</h1>
          <p>
            {recipe.category} · {recipe.difficulty} · {recipe.prepTimeMinutes} min · Serves{' '}
            {recipe.servings}
          </p>

          {isAuthenticated && (
            <div className="form-actions">
              <button
                type="button"
                className="button button--secondary"
                aria-pressed={recipe.isFavourite}
                onClick={handleToggleFavourite}
              >
                {recipe.isFavourite ? '★ Favourite' : '☆ Add to favourites'}
              </button>
              <Link to={`/recipes/${recipe.id}/edit`} className="button button--secondary">
                Edit recipe
              </Link>
              <button
                type="button"
                className="button button--danger"
                onClick={() => setConfirmOpen(true)}
              >
                Delete recipe
              </button>
            </div>
          )}

          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          <h2>Instructions</h2>
          <p>{recipe.instructions}</p>

          <ConfirmModal
            isOpen={confirmOpen}
            title="Delete this recipe?"
            message={`"${recipe.title}" will be removed. This cannot be undone.`}
            confirmLabel="Delete"
            busy={deleting}
            onConfirm={handleDelete}
            onCancel={() => setConfirmOpen(false)}
          />
        </article>
      )}
    </section>
  );
}

export default RecipeDetailPage;