import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRecipeById } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function RecipeDetails({ favorites, addFavorite, removeFavorite, isFavorite }) {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError('');
      try {
        const result = await getRecipeById(id);
        if (!result) {
          setError('Recipe not found');
        } else {
          setRecipe(result);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!recipe) return null;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (name && name.trim()) {
      ingredients.push({ name, measure: measure || '' });
    }
  }

  const fav = isFavorite(recipe.idMeal);

  const handleToggle = () => {
    if (fav) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <div className="recipe-details">
      <Link to="/" className="back-link">← Back to recipes</Link>
      <div className="details-header">
        <div className="details-image">
          <img src={recipe.strMealThumb} alt={recipe.strMeal} />
        </div>
        <div className="details-info">
          <h1>{recipe.strMeal}</h1>
          <p className="details-meta">
            {recipe.strCategory && <span className="tag">{recipe.strCategory}</span>}
            {recipe.strArea && <span className="tag">{recipe.strArea}</span>}
          </p>
          <button
            className={`favorite-btn details-fav ${fav ? 'favorite-active' : ''}`}
            onClick={handleToggle}
          >
            {fav ? '♥ Saved to Favorites' : '♡ Add to Favorites'}
          </button>
        </div>
      </div>

      <div className="details-content">
        <div className="details-ingredients">
          <h2>Ingredients</h2>
          <ul>
            {ingredients.map((ing, i) => (
              <li key={i}>
                <span className="ing-name">{ing.name}</span>
                <span className="ing-measure">{ing.measure}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="details-instructions">
          <h2>Instructions</h2>
          <p>{recipe.strInstructions}</p>
          {recipe.strYoutube && (
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-link"
            >
              Watch on YouTube
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
