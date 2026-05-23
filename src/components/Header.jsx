import { useTheme } from '../context/ThemeContext';
import { Routes, Route, Link } from 'react-router-dom';
import './Header.css';

function Header({ name }) {
    const { theme, toggleTheme } = useTheme();

    return (
        <header>
            <div className="header-content">
                <div>
                    <h1>🎬 CINEPHILE</h1>
                    <h2>By {name}</h2>
                </div>
            </div>
            <div className="header-buttons">
                <button className="theme-toggle" onClick={toggleTheme}>
                    {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
                </button>
                <Link to="/watchlist">
                    <button className="watchlist-button">
                        💖 Watchlist
                    </button>
                </Link>
            </div>
        </header>
    )
}

export default Header