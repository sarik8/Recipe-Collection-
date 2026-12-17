import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getRecipeById, updateRecipe } from '../services/recipeService';
import type { Recipe } from '../types/recipe';
import { fromRecipe } from '../utils/validateRecipe';
import type { RecipeFormData } from '../utils/validateRecipe';
import RecipeForm from '../components/RecipeForm';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

function EditRecipePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const recipeId = Number(id);
    if (Number.isNaN(recipeId)) {
      setError('Recipe not found.');
      setLoading(false);
      return;
    }
    getRecipeById(recipeId)
      .then(setRecipe)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data: RecipeFormData) => {
    if (!recipe) return;
    await updateRecipe(recipe.id, { ...data, isFavourite: recipe.isFavourite });
    navigate(`/recipes/${recipe.id}`, { state: { notice: 'Recipe updated.' } });
  };

  return (
    <section>
      <p>
        <Link to={recipe ? `/recipes/${recipe.id}` : '/recipes'}>← Back</Link>
      </p>
      <h1>Edit recipe</h1>
      {loading && <Loader message="Loading recipe..." />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && recipe && (
        <RecipeForm
          initialValues={fromRecipe(recipe)}
          submitLabel="Save changes"
          cancelTo={`/recipes/${recipe.id}`}
          onSubmit={handleSubmit}
        />
      )}
    </section>
  );
}

export default EditRecipePage;