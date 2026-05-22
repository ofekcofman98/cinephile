import { useState } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from './MovieCard';
import SortControls from './SortControls';
import { sortMovies } from '../lib/sorting';

function MoviesGrid({ movies }) {
    const [currentSort, setCurrentSort] = useState("none");
    const sortedMovies = sortMovies(movies, currentSort);
    if (!movies || movies.length === 0) return null;

    return (
        <>
            <div className="movies-grid-container">
                <div style={{ marginBottom: '20px' }}>
                    <SortControls currentSort={currentSort} onSortChange={setCurrentSort} />
                </div>
                <div className='movie-results'>
                    {sortedMovies.map((movie) => (
                        <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <MovieCard 
                            movie={{
                            id: movie.imdbID,
                            title: movie.Title,
                            year: movie.Year,
                            poster: movie.Poster
                        }} 
                        />             
                        </Link>
                    ))}
                </div>
            </div>
        </>
    )
}

export default MoviesGrid;