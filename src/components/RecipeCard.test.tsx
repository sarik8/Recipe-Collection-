import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { sampleRecipes } from '../test/fixtures';
import RecipeCard from './RecipeCard';

const renderCard = (index: number, headingLevel?: 2 | 3) =>
  render(
    <MemoryRouter>
      <RecipeCard recipe={sampleRecipes[index]} headingLevel={headingLevel} />
    </MemoryRouter>,
  );

describe('RecipeCard', () => {
  it('shows the title as a link to the recipe', () => {
    renderCard(0);
    expect(screen.getByRole('link', { name: 'Pancakes' })).toHaveAttribute('href', '/recipes/1');
  });

  it('shows the category, difficulty and time', () => {
    renderCard(0);
    expect(screen.getByText('Breakfast · Easy · 20 min')).toBeInTheDocument();
  });

  it('shows the favourite badge only for favourites', () => {
    renderCard(0);
    expect(screen.getByText(/Favourite/)).toBeInTheDocument();
  });

  it('does not show the badge for other recipes', () => {
    renderCard(1);
    expect(screen.queryByText(/Favourite/)).not.toBeInTheDocument();
  });

  it('uses the heading level it is given', () => {
    renderCard(0, 2);
    expect(screen.getByRole('heading', { level: 2, name: 'Pancakes' })).toBeInTheDocument();
  });
});