import './Skeleton.css';

function Skeleton({width = '100%', height = '20px', variant = 'text', className = ''}) {
    const style = {
        width: width,
        height: height,
    };

    return (
        <div 
            className={`skeleton skeleton-${variant} ${className}`} 
            style={style}
        >
        </div>
    )
}

export default Skeleton;