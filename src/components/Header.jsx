import { useTheme } from '../context/ThemeContext';
import { Routes, Route, Link } from 'react-router-dom';
import './Header.css';

function Header({ name }) {
    const { theme, toggleTheme } = useTheme();

    return (
        <header>
            <div className="header-content">
                <div>
                    <h1>Movies</h1>
                    <h2>By {name}</h2>
                </div>
            </div>
            <button className="theme-toggle" onClick={toggleTheme}>
                {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
            <Link to="/watchlist" className="watchlist-button">
                <button className="watchlist-button">
                    <span className="btn-icon">💖</span>
                </button>
            </Link>
        </header>
    )
}

export default Header