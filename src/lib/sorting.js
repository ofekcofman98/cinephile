export const sortMovies = (movies, sortBy) => {
    const moviesCopy = [...movies];
    
    switch (sortBy) {
        case "titleAsc":
            return moviesCopy.sort((a, b) => a.Title.localeCompare(b.Title));
        case "titleDesc":
            return moviesCopy.sort((a, b) => b.Title.localeCompare(a.Title));
        case "yearDesc":
            return moviesCopy.sort((a, b) => b.Year - a.Year);
        case "yearAsc":
            return moviesCopy.sort((a, b) => a.Year - b.Year);
        default:
            return moviesCopy;
    }
}