import { useState, useEffect, useCallback } from 'react';
import { searchRecipes, getRandomRecipes } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import RecipeCard from '../components/RecipeCard';

const PAGE_SIZE = 8;

export default function Home({ query, favorites, addFavorite, removeFavorite, isFavorite }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const fetchRecipes = useCallback(async (q) => {
    setLoading(true);
    setError('');
    try {
      if (q.trim()) {
        const results = await searchRecipes(q);
        setRecipes(results);
      } else {
        const results = await getRandomRecipes();
        setRecipes(results);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecipes(query);
  }, [query, fetchRecipes]);

  const handleToggleFavorite = (recipe) => {
    if (isFavorite(recipe.idMeal)) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  const visibleRecipes = recipes.slice(0, visibleCount);
  const hasMore = visibleCount < recipes.length;

  const loadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="home">
      <h2 className="page-title">
        {query ? `Results for "${query}"` : 'Discover Recipes'}
      </h2>
      {recipes.length === 0 ? (
        <p className="no-results">No recipes found. Try a different search!</p>
      ) : (
        <>
          <div className="recipe-grid">
            {visibleRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                isFavorite={isFavorite(recipe.idMeal)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
          {hasMore && (
            <div className="load-more">
              <button onClick={loadMore} className="load-more-btn">
                Load More ({recipes.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
