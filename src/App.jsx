import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';


import './App.css' 
import SearchBar from './components/SearchBar'
import Header from './components/Header'
import MovieDetails from './components/MovieDetails';
import Watchlist from './components/Watchlist';
import MoviesGrid from './components/MoviesGrid';
import Skeleton from './components/skeleton';
function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [noResults, setNoResults] = useState(false);
  const { theme } = useTheme();

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
  
  const fetchMovies = async (query) => {
    setNoResults(false);
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search)
      }
      else if (data.Error === "Movie not found!") {
        setNoResults(true);
        setMovies([]);
      }
      else {
        setError(data.Error);
        setMovies([]);
      }
    } catch (err) {
      setError("Something went wrong. Please try again");
    } finally {
      setLoading(false);
    }

  };

  useEffect(() => {
    fetchMovies("Batman"); 
  }, []);


  return (
    <>
      <div className={`app-container ${theme}`}>
        <Header name={"Ofek Cofman"}/>
        <main>
          <SearchBar onSearch={fetchMovies}/>

          {loading && 
            <div className="movie-results">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} />
            ))}
          </div>
          }
          {error && <p className="error-message">⚠️ {error}</p>}
          {noResults && (
            <div className='no-results'>
              <p>No movies found.</p>
            </div>
          )}
          <Routes>
            <Route path="/" element={
              <MoviesGrid movies={movies} />
            }/>
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/watchlist" element={<Watchlist />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>Made with 🎬 by Ofek Cofman</p>
          <p className="footer-tagline">Your personal movie discovery hub</p>
        </footer>
      </div>
    </>
  );
}

export default App;