import type { Recipe, RecipeInput } from '../types/recipe';

export const sampleRecipes: Recipe[] = [
  {
    id: 1,
    title: 'Pancakes',
    category: 'Breakfast',
    difficulty: 'Easy',
    prepTimeMinutes: 20,
    servings: 4,
    ingredients: ['Flour', 'Milk', 'Eggs'],
    instructions: 'Whisk everything together and fry spoonfuls of batter.',
    isFavourite: true,
  },
  {
    id: 2,
    title: 'Chicken Biryani',
    category: 'Dinner',
    difficulty: 'Hard',
    prepTimeMinutes: 90,
    servings: 6,
    ingredients: ['Basmati rice', 'Chicken', 'Yogurt'],
    instructions: 'Marinate the chicken, par-boil the rice and layer both.',
    isFavourite: false,
  },
  {
    id: 3,
    title: 'Rice Pudding',
    category: 'Dessert',
    difficulty: 'Easy',
    prepTimeMinutes: 40,
    servings: 4,
    ingredients: ['Rice', 'Milk', 'Sugar'],
    instructions: 'Simmer the rice in milk with sugar until thick and creamy.',
    isFavourite: false,
  },
];

export const newRecipeInput: RecipeInput = {
  title: 'Avocado Toast',
  category: 'Breakfast',
  difficulty: 'Easy',
  prepTimeMinutes: 10,
  servings: 2,
  ingredients: ['Bread', 'Avocado'],
  instructions: 'Toast the bread and spread the mashed avocado on top.',
  isFavourite: false,
};