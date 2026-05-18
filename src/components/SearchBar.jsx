import { useState, useEffect, useRef } from "react"
import './SearchBar.css';

function SearchBar({onSearch}) {
    const [inputValue, setInputValue] = useState("")
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    useEffect(() => {
        if (inputValue.trim() === "") return;

        const timer = setTimeout(() => {
            onSearch(inputValue);
        }, 500);

        return () => clearTimeout(timer);
    }, [inputValue]);
    
    const handleSearch = () => {
        if (inputValue.trim() !== "") {
            onSearch(inputValue);
        }
    };

    const handleInputChange = (event) => {
        const value = event.target.value;
        setInputValue(value);
    }

    return (
        <div className="search-bar">
            <input 
                ref={inputRef}
                type="text"
                placeholder="Search for a movie..." 
                value={inputValue} 
                onChange={handleInputChange}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch}>Search</button>
        </div>
    )
}

export default SearchBar