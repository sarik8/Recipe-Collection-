import { Link } from 'react-router-dom';
import type { Recipe } from '../types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
}

function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <h3>
        <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
      </h3>
      <p className="recipe-card__meta">
        {recipe.category} · {recipe.difficulty} · {recipe.prepTimeMinutes} min
      </p>
      {recipe.isFavourite && <p className="recipe-card__badge">★ Favourite</p>}
    </article>
  );
}

export default RecipeCard;