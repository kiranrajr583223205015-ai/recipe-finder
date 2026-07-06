import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  return (
    <div className="recipe-card">
      <Link to={`/recipe/${recipe.idMeal}`} className="recipe-card-link">
        <div className="recipe-card-image">
          <img src={recipe.strMealThumb} alt={recipe.strMeal} loading="lazy" />
        </div>
        <div className="recipe-card-body">
          <h3 className="recipe-card-title">{recipe.strMeal}</h3>
          <p className="recipe-card-category">{recipe.strCategory}</p>
        </div>
      </Link>
      <button
        className={`favorite-btn ${isFavorite ? 'favorite-active' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          onToggleFavorite(recipe);
        }}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '♥' : '♡'}
      </button>
    </div>
  );
}
