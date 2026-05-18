import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "./Button";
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

    if (loading) return <p>Loading movie details...</p>
    if (error) return <p style={{ color: 'red' }}>{error}</p>
    if (!movie) return <p>Movie not found.</p>

    return (
        <div className="movie-details">
            <Button onClick={() => navigate("/")}>Back to Search</Button>
            <div>
                <img src={movie.Poster} alt={movie.Title}/>
                <div>
                    <h1>{movie.Title}</h1>
                    <p><strong>Year:</strong> {movie.Year}</p>
                    <p><strong>Rating:</strong> {movie.imdbRating}/10</p>
                    <p><strong>Genre:</strong> {movie.Genre}</p>
                    <p><strong>Cast:</strong> {movie.Actors}</p>
                    <p><strong>Plot:</strong> {movie.Plot}</p>
                </div>
            </div>
        </div>
    );
}

export default MovieDetails;