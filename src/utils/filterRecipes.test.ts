import { describe, expect, it } from 'vitest';
import { sampleRecipes } from '../test/fixtures';
import { defaultFilters, filterRecipes, hasActiveFilters } from './filterRecipes';

const titles = (filters: Partial<typeof defaultFilters>) =>
  filterRecipes(sampleRecipes, { ...defaultFilters, ...filters }).map((recipe) => recipe.title);

describe('filterRecipes', () => {
  it('returns every recipe, sorted by title, with the default filters', () => {
    expect(titles({})).toEqual(['Chicken Biryani', 'Pancakes', 'Rice Pudding']);
  });

  it('searches by title, ignoring case', () => {
    expect(titles({ search: 'PANcakes' })).toEqual(['Pancakes']);
  });

  it('searches by ingredient', () => {
    expect(titles({ search: 'rice' })).toEqual(['Chicken Biryani', 'Rice Pudding']);
  });

  it('filters by category and difficulty', () => {
    expect(titles({ category: 'Dessert' })).toEqual(['Rice Pudding']);
    expect(titles({ difficulty: 'Hard' })).toEqual(['Chicken Biryani']);
  });

  it('returns an empty list when nothing matches', () => {
    expect(titles({ search: 'zzz' })).toEqual([]);
  });

  it('sorts by preparation time', () => {
    expect(titles({ sort: 'time-asc' })).toEqual(['Pancakes', 'Rice Pudding', 'Chicken Biryani']);
    expect(titles({ sort: 'time-desc' })).toEqual(['Chicken Biryani', 'Rice Pudding', 'Pancakes']);
  });

  it('does not change the original array', () => {
    const copy = [...sampleRecipes];
    filterRecipes(sampleRecipes, { ...defaultFilters, sort: 'time-desc' });
    expect(sampleRecipes).toEqual(copy);
  });
});

describe('hasActiveFilters', () => {
  it('is false for the defaults and true once a filter is set', () => {
    expect(hasActiveFilters(defaultFilters)).toBe(false);
    expect(hasActiveFilters({ ...defaultFilters, search: 'momo' })).toBe(true);
    expect(hasActiveFilters({ ...defaultFilters, category: 'Lunch' })).toBe(true);
  });
});