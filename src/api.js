const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export async function searchRecipes(query) {
  const res = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Failed to fetch recipes');
  const data = await res.json();
  return data.meals || [];
}

export async function getRecipeById(id) {
  const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  if (!res.ok) throw new Error('Failed to fetch recipe details');
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
}

export async function getRandomRecipes() {
  const meals = [];
  for (let i = 0; i < 8; i++) {
    const res = await fetch(`${BASE_URL}/random.php`);
    if (!res.ok) throw new Error('Failed to fetch random recipes');
    const data = await res.json();
    if (data.meals) meals.push(data.meals[0]);
  }
  return meals;
}
