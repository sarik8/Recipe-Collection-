import type { Recipe, RecipeCategory, RecipeDifficulty, RecipeInput } from '../types/recipe';

export interface RecipeFormValues {
  title: string;
  category: RecipeCategory;
  difficulty: RecipeDifficulty;
  prepTimeMinutes: string;
  servings: string;
  ingredients: string; 
  instructions: string;
}

export type RecipeFormData = Omit<RecipeInput, 'isFavourite'>;
export type RecipeFormErrors = Partial<Record<keyof RecipeFormValues, string>>;

export function parseIngredients(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function validateRecipe(values: RecipeFormValues): RecipeFormErrors {
  const errors: RecipeFormErrors = {};

  const title = values.title.trim();
  if (title.length === 0) {
    errors.title = 'Enter a title for the recipe.';
  } else if (title.length < 3) {
    errors.title = 'The title must be at least 3 characters.';
  } else if (title.length > 60) {
    errors.title = 'The title must be 60 characters or fewer.';
  }

  const prepTime = Number(values.prepTimeMinutes);
  if (values.prepTimeMinutes.trim() === '') {
    errors.prepTimeMinutes = 'Enter the preparation time in minutes.';
  } else if (!Number.isInteger(prepTime) || prepTime <= 0) {
    errors.prepTimeMinutes = 'Preparation time must be a whole number greater than 0.';
  } else if (prepTime > 1440) {
    errors.prepTimeMinutes = 'Preparation time cannot be more than 1440 minutes (24 hours).';
  }

  const servings = Number(values.servings);
  if (values.servings.trim() === '') {
    errors.servings = 'Enter how many servings the recipe makes.';
  } else if (!Number.isInteger(servings) || servings < 1 || servings > 50) {
    errors.servings = 'Servings must be a whole number between 1 and 50.';
  }

  if (parseIngredients(values.ingredients).length === 0) {
    errors.ingredients = 'Add at least one ingredient.';
  }

  if (values.instructions.trim().length < 20) {
    errors.instructions = 'The instructions must be at least 20 characters.';
  }

  return errors;
}

export function toRecipeData(values: RecipeFormValues): RecipeFormData {
  return {
    title: values.title.trim(),
    category: values.category,
    difficulty: values.difficulty,
    prepTimeMinutes: Number(values.prepTimeMinutes),
    servings: Number(values.servings),
    ingredients: parseIngredients(values.ingredients),
    instructions: values.instructions.trim(),
  };
}

export function fromRecipe(recipe: Recipe): RecipeFormValues {
  return {
    title: recipe.title,
    category: recipe.category,
    difficulty: recipe.difficulty,
    prepTimeMinutes: String(recipe.prepTimeMinutes),
    servings: String(recipe.servings),
    ingredients: recipe.ingredients.join('\n'),
    instructions: recipe.instructions,
  };
}