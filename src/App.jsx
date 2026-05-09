import { useState } from 'react';
import './App.css' 
import SearchBar from './components/SearchBar'
import Header from './components/Header'

function App() {
  const [movies, setMovies] = useState([]);

  const handleSearchSubmit = (searchQuery) => {
    console.log("User searched for:", searchQuery);
  }
  
  return (
    <>
      <div className="app-container">
        <Header name={"Ofek Cofman"}/>
        <main>
          <SearchBar onSearch={handleSearchSubmit}/>
        </main>
      </div>
    </>
  );
}

export default App;