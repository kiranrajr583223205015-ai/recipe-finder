import { searchCuratedRecipes, getCuratedRecipeById, getCuratedRecipes } from './data/curatedRecipes';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export async function searchRecipes(query) {
  const res = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Failed to fetch recipes');
  const data = await res.json();
  const apiMeals = data.meals || [];
  const curated = searchCuratedRecipes(query);
  const seen = new Set(apiMeals.map((m) => m.idMeal));
  const uniqueCurated = curated.filter((c) => !seen.has(c.idMeal));
  return [...apiMeals, ...uniqueCurated];
}

export async function getRecipeById(id) {
  if (id.startsWith('curated-')) {
    return getCuratedRecipeById(id) || null;
  }
  const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  if (!res.ok) throw new Error('Failed to fetch recipe details');
  const data = await res.json();
  if (data.meals && data.meals[0]) return data.meals[0];
  return getCuratedRecipeById(id);
}

export async function getRandomRecipes() {
  const meals = [];
  for (let i = 0; i < 6; i++) {
    const res = await fetch(`${BASE_URL}/random.php`);
    if (!res.ok) throw new Error('Failed to fetch random recipes');
    const data = await res.json();
    if (data.meals) meals.push(data.meals[0]);
  }
  const curated = getCuratedRecipes();
  const shuffled = [...curated].sort(() => Math.random() - 0.5);
  return [...meals, ...shuffled.slice(0, 2)];
}
