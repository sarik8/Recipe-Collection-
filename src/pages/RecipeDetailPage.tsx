import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getRecipeById } from '../services/recipeService';
import type { Recipe } from '../types/recipe';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';

function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  

  useEffect(() => {
    const recipeId = Number(id);
    if (Number.isNaN(recipeId)) {
      setError('Recipe not found.');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    getRecipeById(recipeId)
      .then(setRecipe)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <section>
      <p>
        <Link to="/recipes">← Back to recipes</Link>
      </p>
      <div className="page-heading">
        <h1>All recipes</h1>
          {isAuthenticated && (
            <Link to="/recipes/new" className="button">
            Add recipe
            </Link>
          )}
      </div>
      {loading && <Loader message="Loading recipe..." />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && recipe && (
        <article>
          <h1>{recipe.title}</h1>
          <p>
            {recipe.category} · {recipe.difficulty} · {recipe.prepTimeMinutes} min · Serves{' '}
            {recipe.servings}
          </p>
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          <h2>Instructions</h2>
          <p>{recipe.instructions}</p>
        </article>
        
      )}
      {isAuthenticated && !loading && !error && recipe && (
        <p>
          <Link to={`/recipes/${recipe.id}/edit`} className="button">
            Edit recipe
          </Link>
        </p>
      )}
    </section>
  );
  
}

export default RecipeDetailPage;