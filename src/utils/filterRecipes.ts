import type { Recipe, RecipeCategory, RecipeDifficulty } from '../types/recipe';

export type SortOption = 'title-asc' | 'time-asc' | 'time-desc';

export interface RecipeFilterState {
  search: string;
  category: RecipeCategory | 'All';
  difficulty: RecipeDifficulty | 'All';
  sort: SortOption;
}

export const defaultFilters: RecipeFilterState = {
  search: '',
  category: 'All',
  difficulty: 'All',
  sort: 'title-asc',
};

export function hasActiveFilters(filters: RecipeFilterState): boolean {
  return (
    filters.search.trim() !== '' || filters.category !== 'All' || filters.difficulty !== 'All'
  );
}

export function filterRecipes(recipes: Recipe[], filters: RecipeFilterState): Recipe[] {
  const term = filters.search.trim().toLowerCase();

  const matches = recipes.filter((recipe) => {
    const matchesSearch =
      term === '' ||
      recipe.title.toLowerCase().includes(term) ||
      recipe.ingredients.some((ingredient) => ingredient.toLowerCase().includes(term));
    const matchesCategory = filters.category === 'All' || recipe.category === filters.category;
    const matchesDifficulty =
      filters.difficulty === 'All' || recipe.difficulty === filters.difficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return [...matches].sort((a, b) => {
    if (filters.sort === 'time-asc') return a.prepTimeMinutes - b.prepTimeMinutes;
    if (filters.sort === 'time-desc') return b.prepTimeMinutes - a.prepTimeMinutes;
    return a.title.localeCompare(b.title);
  });
}
