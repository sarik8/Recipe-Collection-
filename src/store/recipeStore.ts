import { create } from 'zustand';
import { createRecipe, deleteRecipe, getRecipes, updateRecipe } from '../services/recipeService';
import type { Recipe, RecipeInput } from '../types/recipe';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

interface RecipeState {
  recipes: Recipe[];
  status: LoadStatus;
  error: string | null;
  fetchRecipes: (force?: boolean) => Promise<void>;
  addRecipe: (input: RecipeInput) => Promise<Recipe>;
  editRecipe: (id: number, input: RecipeInput) => Promise<Recipe>;
  removeRecipe: (id: number) => Promise<void>;
  toggleFavourite: (id: number) => Promise<void>;
}

export const useRecipeStore = create<RecipeState>()((set, get) => ({
  recipes: [],
  status: 'idle',
  error: null,

  fetchRecipes: async (force = false) => {
    const { status } = get();
    if (status === 'loading' || (status === 'success' && !force)) return;

    set({ status: 'loading', error: null });
    try {
      const recipes = await getRecipes();
      set({ recipes, status: 'success' });
    } catch (error) {
      set({
        status: 'error',
        error: error instanceof Error ? error.message : 'Could not load recipes.',
      });
    }
  },

  addRecipe: async (input) => {
    const created = await createRecipe(input);
    set((state) => ({ recipes: [...state.recipes, created] }));
    return created;
  },

  editRecipe: async (id, input) => {
    const updated = await updateRecipe(id, input);
    set((state) => ({
      recipes: state.recipes.map((recipe) => (recipe.id === id ? updated : recipe)),
    }));
    return updated;
  },

  removeRecipe: async (id) => {
    await deleteRecipe(id);
    set((state) => ({ recipes: state.recipes.filter((recipe) => recipe.id !== id) }));
  },


  toggleFavourite: async (id) => {
    const previous = get().recipes;
    const current = previous.find((recipe) => recipe.id === id);
    if (!current) return;

    set({
      recipes: previous.map((recipe) =>
        recipe.id === id ? { ...recipe, isFavourite: !recipe.isFavourite } : recipe,
      ),
    });
    try {
      await updateRecipe(id, { ...current, isFavourite: !current.isFavourite });
    } catch (error) {
      set({ recipes: previous });
      throw error;
    }
  },
}));