import { Link } from 'react-router-dom';
import { useRecipes } from '../hooks/useRecipes';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import RecipeCard from '../components/RecipeCard';
import { usePageTitle } from '../hooks/usePageTitle';

function HomePage() {
  usePageTitle('Home');
  const { recipes, loading, error, reload } = useRecipes();
  const favourites = recipes.filter((r) => r.isFavourite).slice(0, 3);

  return (
    <section>
      <h1>Welcome to Recipe Collection</h1>
      <p>Browse, save and organise your favourite recipes.</p>
      <p>
        <Link to="/recipes">View all recipes</Link>
      </p>

      <h2>Favourites</h2>
      {loading && <Loader message="Loading favourites..." />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {!loading && !error && favourites.length === 0 && (
        <EmptyState title="No favourites yet" message="Mark a recipe as a favourite to see it here." />
      )}
      {!loading && !error && favourites.length > 0 && (
        <div className="recipe-grid">
          {favourites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </section>
  );
  
}

export default HomePage;