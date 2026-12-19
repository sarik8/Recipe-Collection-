export const RECIPE_CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'] as const;
export const RECIPE_DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const;

export type RecipeCategory = (typeof RECIPE_CATEGORIES)[number];
export type RecipeDifficulty = (typeof RECIPE_DIFFICULTIES)[number];

export interface Recipe {
  id: number;
  title: string;
  category: RecipeCategory;
  difficulty: RecipeDifficulty;
  prepTimeMinutes: number;
  servings: number;
  ingredients: string[];
  instructions: string;
  isFavourite: boolean;
}

export type RecipeInput = Omit<Recipe, 'id'>;