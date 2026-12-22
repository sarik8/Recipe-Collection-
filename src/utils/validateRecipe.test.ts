import { describe, expect, it } from 'vitest';
import { sampleRecipes } from '../test/fixtures';
import { fromRecipe, toRecipeData, validateRecipe } from './validateRecipe';
import type { RecipeFormValues } from './validateRecipe';

const validValues: RecipeFormValues = {
  title: 'Dal Bhat',
  category: 'Dinner',
  difficulty: 'Medium',
  prepTimeMinutes: '60',
  servings: '4',
  ingredients: 'Lentils\nRice',
  instructions: 'Boil the lentils, temper the spices and serve with rice.',
};

describe('validateRecipe', () => {
  it('returns no errors for valid values', () => {
    expect(validateRecipe(validValues)).toEqual({});
  });

  it('requires a title of at least 3 characters', () => {
    expect(validateRecipe({ ...validValues, title: '' }).title).toBe('Enter a title for the recipe.');
    expect(validateRecipe({ ...validValues, title: 'ab' }).title).toBe(
      'The title must be at least 3 characters.',
    );
  });

  it('rejects a preparation time that is not a positive whole number', () => {
    expect(validateRecipe({ ...validValues, prepTimeMinutes: '0' }).prepTimeMinutes).toBeDefined();
    expect(validateRecipe({ ...validValues, prepTimeMinutes: '12.5' }).prepTimeMinutes).toBeDefined();
    expect(validateRecipe({ ...validValues, prepTimeMinutes: '' }).prepTimeMinutes).toBeDefined();
  });

  it('keeps servings between 1 and 50', () => {
    expect(validateRecipe({ ...validValues, servings: '0' }).servings).toBeDefined();
    expect(validateRecipe({ ...validValues, servings: '51' }).servings).toBeDefined();
    expect(validateRecipe({ ...validValues, servings: '50' }).servings).toBeUndefined();
  });

  it('requires at least one ingredient and ignores blank lines', () => {
    expect(validateRecipe({ ...validValues, ingredients: '  \n \n' }).ingredients).toBe(
      'Add at least one ingredient.',
    );
  });

  it('requires instructions of at least 20 characters', () => {
    expect(validateRecipe({ ...validValues, instructions: 'Too short' }).instructions).toBeDefined();
  });
});

describe('recipe form conversion', () => {
  it('trims text and converts numbers and ingredients', () => {
    const data = toRecipeData({
      ...validValues,
      title: '  Dal Bhat  ',
      ingredients: ' Lentils \n\n Rice ',
    });

    expect(data.title).toBe('Dal Bhat');
    expect(data.prepTimeMinutes).toBe(60);
    expect(data.servings).toBe(4);
    expect(data.ingredients).toEqual(['Lentils', 'Rice']);
  });

  it('pre-fills the form values from an existing recipe', () => {
    const values = fromRecipe(sampleRecipes[0]);

    expect(values.title).toBe('Pancakes');
    expect(values.prepTimeMinutes).toBe('20');
    expect(values.ingredients).toBe('Flour\nMilk\nEggs');
  });
});