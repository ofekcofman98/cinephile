import { createContext, useState, useContext, useEffect } from 'react';
import * as watchlistLib from '../lib/watchlist';

const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
    const [watchlist, setWatchlist] = useState([]);

    useEffect(() => {
        setWatchlist(watchlistLib.getWatchlist());
    }, []);

    const addMovie = (movie) => {
        const updatedWatchlist = watchlistLib.addToWatchlist(movie);
        setWatchlist(updatedWatchlist);
   };

    const removeMovie = (movieId) => {
        const updatedList = watchlistLib.removeFromWatchlist(movieId);
        setWatchlist(updatedList);
    };

    const isInWatchlist = (movieId) => {
        return watchlist.some(m => m.imdbID === movieId);
    };

    return (
        <WatchlistContext.Provider value={{ watchlist, addMovie, removeMovie, isInWatchlist }}>
            {children}
        </WatchlistContext.Provider>
    );
};

export function useWatchlist() {
    const context = useContext(WatchlistContext);
    if (!context) {
        throw new Error('useWatchlist must be used within WatchlistProvider');
    }
    return context;
}