import { useState } from "react";
import { useWatchlist } from "../context/WatchlistContext";
import Button from "./Button";
import './Button.css';

function WatchListButton({ movie }) {
    const { addMovie, removeMovie, isInWatchlist } = useWatchlist();
    const [isHovered, setIsHovered] = useState(false);

    if (!movie) return null;

    const isAdded = isInWatchlist(movie.imdbID);

    const handleToggle = () => {
        if (isAdded) {
            removeMovie(movie.imdbID);
        } else {
            addMovie(movie); 
        }
    };

    const getButtonContent = () => {
        if (isAdded && isHovered) {
            return (
                <>
                    <span className="btn-icon">✕</span>
                    Remove
                </>
            );
        }
        if (isAdded) {
            return (
                <>
                    <span className="btn-icon">✓</span>
                    In Watchlist
                </>
            );
        }
        return (
            <>
                <span className="btn-icon">+</span>
                Add to Watchlist
            </>
        );
    };
    
    return (
        <Button 
            onClick={handleToggle} 
            className={isAdded ? "btn-watchlist-added" : "btn-watchlist-add"}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {getButtonContent()}
        </Button>
    );
};

export default WatchListButton;
