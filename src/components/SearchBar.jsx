import { use, useState } from "react"

function SearchBar({city, setCity}) {
    const [inputValue, setInputValue] = useState("")

    const handleSearch = () => {
        if (inputValue.trim() !== "") {
            onSearch(inputValue);
        }
    };

    const handleInputChange = (event) => {
        setInputValue(event.target.value)
    }

    return (
        <div className="search-bar">
            <input 
                type="text"
                placeholder="Search for a movie..." 
                value={inputValue} 
                onChange={handleInputChange}
            />
            <button onClick={handleSearch}>Search</button>
        </div>
    )
}

export default SearchBar