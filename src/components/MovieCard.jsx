function MovieCard({ movie }) {

    if (!movie) {
        return null;
    }

    const {title, year, rating, poster, imdbRating} = movie;

    return (
        <div className="movie-card">
            <div className="movie-card-image">
                <img src={poster !== "N/A" ? poster : "/placeholder.png"} alt={title} />
                <div className="movie-card-overlay">
                    <div className="movie-card-rating">
                        ⭐ {imdbRating || 'N/A'}
                    </div>
                </div>
            </div>
            <div className="movie-card-content">
                <h3>{title}</h3>
                <p className="movie-year">{year}</p>
            </div>
        </div>
    )
}

export default MovieCard;