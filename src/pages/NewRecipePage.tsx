import { Link, useNavigate } from 'react-router-dom';
import { useRecipeStore } from '../store/recipeStore';
import type { RecipeFormData } from '../utils/validateRecipe';
import RecipeForm from '../components/RecipeForm';
import { usePageTitle } from '../hooks/usePageTitle';

function NewRecipePage() {
  usePageTitle('Add recipe');
  const navigate = useNavigate();
  const addRecipe = useRecipeStore((state) => state.addRecipe);

  const handleSubmit = async (data: RecipeFormData) => {
    const created = await addRecipe({ ...data, isFavourite: false });
    navigate(`/recipes/${created.id}`, { state: { notice: 'Recipe created.' } });
  };

  return (
    <section>
      <p>
        <Link to="/recipes">← Back to recipes</Link>
      </p>
      <h1>Add a recipe</h1>
      <RecipeForm submitLabel="Create recipe" cancelTo="/recipes" onSubmit={handleSubmit} />
    </section>
  );
}

export default NewRecipePage;