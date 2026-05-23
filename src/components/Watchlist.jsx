import { useWatchlist } from '../context/WatchlistContext';
import { useNavigate, Link } from 'react-router-dom';
import Button from './Button';
import MoviesGrid from './MoviesGrid';
import './Watchlist.css';

function Watchlist() {
    const { watchlist } = useWatchlist();
    const navigate = useNavigate();
    
    return (
        <>
        <div className="watchlist-page">
            <h1>My Watchlist</h1>
            <Button onClick={() => navigate("/")}>Back to Search</Button>
            {watchlist.length === 0 ? (
                <p>Your watchlist is empty. Start adding movies!</p>
            ) : (
                <MoviesGrid movies={watchlist} />
            )}
        </div>
        </>
    );
}
export default Watchlist;