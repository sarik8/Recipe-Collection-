import { Link, useNavigate } from 'react-router-dom';
import { createRecipe } from '../services/recipeService';
import type { RecipeFormData } from '../utils/validateRecipe';
import RecipeForm from '../components/RecipeForm';

function NewRecipePage() {
  const navigate = useNavigate();

  const handleSubmit = async (data: RecipeFormData) => {
    const created = await createRecipe({ ...data, isFavourite: false });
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