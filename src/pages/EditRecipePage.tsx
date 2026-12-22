import { Link, useNavigate, useParams } from 'react-router-dom';
import { useRecipe } from '../hooks/useRecipe';
import { useRecipeStore } from '../store/recipeStore';
import { fromRecipe } from '../utils/validateRecipe';
import type { RecipeFormData } from '../utils/validateRecipe';
import RecipeForm from '../components/RecipeForm';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { usePageTitle } from '../hooks/usePageTitle';

function EditRecipePage() {
  usePageTitle('Edit recipe');
  const { id } = useParams<{ id: string }>();
  const recipeId = Number(id);
  const navigate = useNavigate();
  const editRecipe = useRecipeStore((state) => state.editRecipe);
  const { recipe, loading, error } = useRecipe(Number.isNaN(recipeId) ? null : recipeId);

  const handleSubmit = async (data: RecipeFormData) => {
    if (!recipe) return;
    await editRecipe(recipe.id, { ...data, isFavourite: recipe.isFavourite });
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