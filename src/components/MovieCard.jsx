function MovieCard({ movie }) {

    if (!movie) {
        return null;
    }

    const {title, year, rating, poster} = movie;

    return (
        <div className="movie-card">
            {/* <img src={poster} alt={title} style={{width: '200px'}} /> */}
            <img src={poster !== "N/A" ? poster : "/placeholder.png"} alt={title} style={{width: '200px'}}/>
            <h3>{title}</h3>
            <p>{year}</p>
            {/* <p>{rating}/10</p> */}
        </div>
    )
}

export default MovieCard;