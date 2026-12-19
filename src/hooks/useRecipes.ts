import { useEffect } from 'react';
import { useRecipeStore } from '../store/recipeStore';

export function useRecipes() {
  const recipes = useRecipeStore((state) => state.recipes);
  const status = useRecipeStore((state) => state.status);
  const error = useRecipeStore((state) => state.error);
  const fetchRecipes = useRecipeStore((state) => state.fetchRecipes);

  useEffect(() => {
    void fetchRecipes();
  }, [fetchRecipes]);

  return {
    recipes,
    loading: status === 'idle' || status === 'loading',
    error: status === 'error' ? error : null,
    reload: () => void fetchRecipes(true),
  };
}