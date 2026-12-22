import { Link } from 'react-router-dom';
import type { Recipe } from '../types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  headingLevel?: 2 | 3;
}

function RecipeCard({ recipe, headingLevel = 3 }: RecipeCardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <article className="recipe-card">
      <Heading>
        <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
      </Heading>
      <p className="recipe-card__meta">
        {recipe.category} · {recipe.difficulty} · {recipe.prepTimeMinutes} min
      </p>
      {recipe.isFavourite && <p className="recipe-card__badge">★ Favourite</p>}
    </article>
  );
}

export default RecipeCard;