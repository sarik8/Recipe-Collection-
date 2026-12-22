import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { newRecipeInput, sampleRecipes } from '../test/fixtures';

type RecipeService = typeof import('./recipeService');

// A fresh module for every test, because the service caches its data
async function loadService(): Promise<RecipeService> {
  vi.resetModules();
  return import('./recipeService');
}

function mockFetch(response: { ok: boolean; status: number; body?: unknown }) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: response.ok,
      status: response.status,
      json: () => Promise.resolve(response.body),
    }),
  );
}

// Skips the simulated network delay, then waits for the result
async function finish<T>(promise: Promise<T>): Promise<T> {
  await vi.advanceTimersByTimeAsync(1000);
  return promise;
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('recipeService', () => {
  it('loads recipes from the JSON file', async () => {
    mockFetch({ ok: true, status: 200, body: sampleRecipes });
    const service = await loadService();

    const recipes = await finish(service.getRecipes());

    expect(recipes).toEqual(sampleRecipes);
    expect(fetch).toHaveBeenCalledWith('/data/recipes.json');
  });

  it('throws a friendly error when the file cannot be loaded', async () => {
    mockFetch({ ok: false, status: 404 });
    const service = await loadService();

    const assertion = expect(service.getRecipes()).rejects.toThrow(/Could not load recipes/);
    await vi.advanceTimersByTimeAsync(1000);

    await assertion;
  });

  it('creates a recipe with the next free id', async () => {
    mockFetch({ ok: true, status: 200, body: sampleRecipes });
    const service = await loadService();

    const created = await finish(service.createRecipe(newRecipeInput));
    const all = await finish(service.getRecipes());

    expect(created.id).toBe(4);
    expect(all).toHaveLength(4);
  });

  it('updates an existing recipe', async () => {
    mockFetch({ ok: true, status: 200, body: sampleRecipes });
    const service = await loadService();

    await finish(service.updateRecipe(1, { ...newRecipeInput, title: 'Blueberry Pancakes' }));
    const all = await finish(service.getRecipes());

    expect(all.find((recipe) => recipe.id === 1)?.title).toBe('Blueberry Pancakes');
  });

  it('deletes a recipe', async () => {
    mockFetch({ ok: true, status: 200, body: sampleRecipes });
    const service = await loadService();

    await finish(service.deleteRecipe(2));
    const all = await finish(service.getRecipes());

    expect(all).toHaveLength(2);
    expect(all.some((recipe) => recipe.id === 2)).toBe(false);
  });

  it('rejects when deleting a recipe that does not exist', async () => {
    mockFetch({ ok: true, status: 200, body: sampleRecipes });
    const service = await loadService();

    const assertion = expect(service.deleteRecipe(999)).rejects.toThrow('Cannot delete');
    await vi.advanceTimersByTimeAsync(1000);

    await assertion;
  });
});