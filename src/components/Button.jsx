import './Button.css';

function Button({ onClick, children, type= "button", className= "", onMouseEnter, onMouseLeave }) {
    return (
        <button 
            type={type} 
            onClick={onClick} 
            className={`btn ${className}`}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            {children}
        </button>
    )
}

export default Button;