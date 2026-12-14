export type RecipeCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert' | 'Snack';
export type RecipeDifficulty = 'Easy' | 'Medium' | 'Hard';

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

// What a form submits: a recipe without an id (the service assigns it)
export type RecipeInput = Omit<Recipe, 'id'>;