import { useEffect, useState } from 'react';
import { getRecipes } from './services/recipeService';
import type { Recipe } from './types/recipe';

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getRecipes()
      .then(setRecipes)
      .catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <p>{error}</p>;
  return (
    <>
      <h1>Recipe Collection</h1>
      <p>Loaded {recipes.length} recipes</p>
    </>
  );
}

export default App;