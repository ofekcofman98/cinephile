import { Link } from 'react-router-dom';
import MovieCard from './MovieCard';

function MoviesGrid({ movies }) {
    return (
        <>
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
            ))}
        </div>
        </>
    )
}

export default MoviesGrid;