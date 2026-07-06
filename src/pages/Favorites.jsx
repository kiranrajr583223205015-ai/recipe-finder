import RecipeCard from '../components/RecipeCard';

export default function Favorites({ favorites, addFavorite, removeFavorite, isFavorite }) {
  const handleToggleFavorite = (recipe) => {
    if (isFavorite(recipe.idMeal)) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <div className="favorites">
      <h2 className="page-title">Your Favorites</h2>
      {favorites.length === 0 ? (
        <p className="no-results">
          No favorites yet. Search and save recipes you love!
        </p>
      ) : (
        <div className="recipe-grid">
          {favorites.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              isFavorite={true}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
