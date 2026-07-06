import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import RecipeDetails from './pages/RecipeDetails'
import Favorites from './pages/Favorites'
import { useFavorites } from './hooks/useFavorites'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites()

  return (
    <div className="app">
      <Navbar query={query} setQuery={setQuery} onSearch={setQuery} />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                query={query}
                favorites={favorites}
                addFavorite={addFavorite}
                removeFavorite={removeFavorite}
                isFavorite={isFavorite}
              />
            }
          />
          <Route
            path="/recipe/:id"
            element={
              <RecipeDetails
                favorites={favorites}
                addFavorite={addFavorite}
                removeFavorite={removeFavorite}
                isFavorite={isFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                addFavorite={addFavorite}
                removeFavorite={removeFavorite}
                isFavorite={isFavorite}
              />
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
