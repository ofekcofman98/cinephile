import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';


import './App.css' 
import SearchBar from './components/SearchBar'
import Header from './components/Header'
import MovieCard from './components/MovieCard'
import MovieDetails from './components/MovieDetails';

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

          {loading && <p>Loading...</p>}
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {noResults && (
            <div className='no-results'>
              <p>No movies found.</p>
            </div>
          )}
          <Routes>
            <Route path="/" element={
              <div className='movie-results'>
                {movies.map((movie) => (
                  <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID}>
                    <MovieCard 
                      movie={{
                        id: movie.imdbID,
                        title: movie.Title,
                        year: movie.Year,
                        poster: movie.Poster
                      }} 
                    />             
                  </Link>
                )
                )}
              </div>
            } />
            <Route path="/movie/:id" element={<MovieDetails />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;