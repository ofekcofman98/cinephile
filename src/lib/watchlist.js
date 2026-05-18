const STORAGE_KEY = 'cinephile_watchlist';

const getWatchlist = () => {
    const watchlist = localStorage.getItem(STORAGE_KEY);
    return watchlist ? JSON.parse(watchlist) : [];
}

const addToWatchlist = (movie) => {
    const watchlist = getWatchlist();
    if (!watchlist.some(item => item.imdbID === movie.imdbID)) {
        watchlist.push(movie);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
    }
    return watchlist;
}

const removeFromWatchlist = (movieId) => {
    const watchlist = getWatchlist();
    const updatedWatchlist = watchlist.filter(item => item.imdbID !== movieId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedWatchlist));
    return updatedWatchlist;
}

const isInWatchlist = (movieId) => {
    const watchlist = getWatchlist();
    return watchlist.some(item => item.imdbID === movieId);
}

export { getWatchlist, addToWatchlist, removeFromWatchlist, isInWatchlist };