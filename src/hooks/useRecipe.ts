import { useEffect } from 'react';
import { useRecipeStore } from '../store/recipeStore';

export function useRecipe(id: number | null) {
  const recipe = useRecipeStore((state) =>
    id === null ? undefined : state.recipes.find((item) => item.id === id),
  );
  const status = useRecipeStore((state) => state.status);
  const storeError = useRecipeStore((state) => state.error);
  const fetchRecipes = useRecipeStore((state) => state.fetchRecipes);

  useEffect(() => {
    void fetchRecipes();
  }, [fetchRecipes]);

  const loading = status === 'idle' || status === 'loading';
  let error: string | null = null;
  if (status === 'error') {
    error = storeError;
  } else if (status === 'success' && !recipe) {
    error = 'Recipe not found.';
  }

  return { recipe, loading, error, reload: () => void fetchRecipes(true) };
}