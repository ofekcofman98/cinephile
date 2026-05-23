import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "./Button";
import WatchListButton from "./WatchListButton";
import './MovieDetails.css';

function MovieDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

    useEffect(() => {
        const fetchingMovie = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
                const data = await response.json();
                setMovie(data);
            } catch (err) {
                setError("Something went wrong. Please try again");
            } finally {
                setLoading(false);
            }
        };
        fetchingMovie();
    }, [id, API_KEY])

    return (
        <>
            {loading && <p className="loading-message">✨ Loading movie details...</p>}
            {error && <p className="error-message">⚠️ {error}</p>}
            {!loading && !error && !movie && <p className="error-message">Movie not found.</p>}
            {!loading && !error && movie && (
                <div className="movie-details">
                    <Button onClick={() => navigate("/")}>← Back to Search</Button>
                    <WatchListButton movie={movie} />
                    <div>
                        <img src={movie.Poster} alt={movie.Title}/>
                        <div>
                            <h1>{movie.Title}</h1>
                            <p><strong>Year:</strong> {movie.Year}</p>
                            <p><strong>Rating:</strong> {movie.imdbRating}/10 ⭐</p>
                            <p><strong>Genre:</strong> {movie.Genre}</p>
                            <p><strong>Cast:</strong> {movie.Actors}</p>
                            <p><strong>Plot:</strong> {movie.Plot}</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default MovieDetails;