import type { Recipe, RecipeInput } from '../types/recipe';

const DATA_URL = `${import.meta.env.BASE_URL}data/recipes.json`;
const DELAY_MS = 500;

let recipes: Recipe[] | null = null;

const delay = (ms: number = DELAY_MS): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function loadRecipes(): Promise<Recipe[]> {
  if (recipes !== null) {
    return recipes;
  }
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }
    recipes = (await response.json()) as Recipe[];
    return recipes;
  } catch {
    throw new Error('Could not load recipes. Please check your connection and try again.');
  }
}

export async function getRecipes(): Promise<Recipe[]> {
  await delay();
  const data = await loadRecipes();
  return [...data];
}

export async function getRecipeById(id: number): Promise<Recipe> {
  await delay();
  const data = await loadRecipes();
  const recipe = data.find((r) => r.id === id);
  if (!recipe) {
    throw new Error('Recipe not found.');
  }
  return { ...recipe };
}

export async function createRecipe(input: RecipeInput): Promise<Recipe> {
  await delay();
  const data = await loadRecipes();
  const nextId = data.reduce((max, r) => Math.max(max, r.id), 0) + 1;
  const created: Recipe = { ...input, id: nextId };
  recipes = [...data, created];
  return { ...created };
}

export async function updateRecipe(id: number, input: RecipeInput): Promise<Recipe> {
  await delay();
  const data = await loadRecipes();
  if (!data.some((r) => r.id === id)) {
    throw new Error('Cannot update: recipe not found.');
  }
  const updated: Recipe = { ...input, id };
  recipes = data.map((r) => (r.id === id ? updated : r));
  return { ...updated };
}

export async function deleteRecipe(id: number): Promise<void> {
  await delay();
  const data = await loadRecipes();
  if (!data.some((r) => r.id === id)) {
    throw new Error('Cannot delete: recipe not found.');
  }
  recipes = data.filter((r) => r.id !== id);
}