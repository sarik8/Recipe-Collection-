import type { ChangeEvent } from 'react';
import { RECIPE_CATEGORIES, RECIPE_DIFFICULTIES } from '../types/recipe';
import type { RecipeFilterState, SortOption } from '../utils/filterRecipes';
import FormField from './FormField';

interface RecipeFiltersProps {
  filters: RecipeFilterState;
  onChange: (filters: RecipeFilterState) => void;
}

function RecipeFilters({ filters, onChange }: RecipeFiltersProps) {
  const update = <K extends keyof RecipeFilterState>(key: K, value: RecipeFilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="filters" role="search" aria-label="Search and filter recipes">
      <FormField id="search" label="Search">
        <input
          id="search"
          type="search"
          placeholder="Title or ingredient"
          value={filters.search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => update('search', event.target.value)}
        />
      </FormField>

      <FormField id="filter-category" label="Category">
        <select
          id="filter-category"
          value={filters.category}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            update('category', event.target.value as RecipeFilterState['category'])
          }
        >
          <option value="All">All categories</option>
          {RECIPE_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="filter-difficulty" label="Difficulty">
        <select
          id="filter-difficulty"
          value={filters.difficulty}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            update('difficulty', event.target.value as RecipeFilterState['difficulty'])
          }
        >
          <option value="All">All levels</option>
          {RECIPE_DIFFICULTIES.map((difficulty) => (
            <option key={difficulty} value={difficulty}>
              {difficulty}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="sort" label="Sort by">
        <select
          id="sort"
          value={filters.sort}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            update('sort', event.target.value as SortOption)
          }
        >
          <option value="title-asc">Title (A to Z)</option>
          <option value="time-asc">Quickest first</option>
          <option value="time-desc">Longest first</option>
        </select>
      </FormField>
    </div>
  );
}

export default RecipeFilters;