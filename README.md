# Recipe Finder

A responsive recipe finder application built with React and Vite that uses [TheMealDB API](https://www.themealdb.com/api.php) to search and browse recipes.

## Features

- Search recipes by name
- Browse random recipes on home page
- Recipe cards with image, title, and category
- Detailed recipe view with ingredients and cooking instructions
- Add/remove favorites (persisted in localStorage)
- Load-more pagination
- Responsive design for all screen sizes
- Loading and error state handling

## Tech Stack

- React 19
- React Router v7
- Vite
- TheMealDB API (free, no API key required)

## Setup Instructions

1. Clone the repository:
   ```
   git clone https://github.com/YOUR_USERNAME/recipe-finder.git
   cd recipe-finder
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Run the development server:
   ```
   npm run dev
   ```

4. Open http://localhost:5173 in your browser.

## Build for Production

```
npm run build
```

The output will be in the `dist/` folder.

## Deploy to GitHub Pages

1. Install `gh-pages`:
   ```
   npm install --save-dev gh-pages
   ```

2. Add these fields to `package.json`:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/recipe-finder"
   ```

3. Add a `deploy` script:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. Set the `base` in `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/recipe-finder/',
     plugins: [react()],
   })
   ```

5. Deploy:
   ```
   npm run deploy
   ```

## Deploy to Netlify (Recommended)

1. Push the repository to GitHub.
2. Go to [Netlify](https://app.netlify.com/) and click "Add new site" → "Import an existing project".
3. Connect your GitHub repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click "Deploy site".

## Deploy to Vercel

1. Push the repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and click "Add New" → "Project".
3. Import your GitHub repository.
4. Framework preset: Vite
5. Click "Deploy".

## Project Structure

```
src/
  api.js                 # API functions for TheMealDB
  App.jsx                # Main app with routing
  App.css                # All component styles
  index.css              # Base/reset styles
  main.jsx               # Entry point with BrowserRouter
  components/
    Navbar.jsx           # Navigation bar with search
    RecipeCard.jsx       # Recipe card component
    LoadingSpinner.jsx   # Loading indicator
    ErrorMessage.jsx     # Error display
  pages/
    Home.jsx             # Home page with recipe grid
    RecipeDetails.jsx    # Recipe detail page
    Favorites.jsx        # Favorites page
  hooks/
    useFavorites.js      # Custom hook for favorites (localStorage)
```

## API

This app uses [TheMealDB](https://www.themealdb.com/api.php) free API:

- `search.php?s={query}` - Search meals by name
- `lookup.php?i={id}` - Lookup meal by ID
- `random.php` - Get a random meal
