function SortControls( { currentSort, onSortChange }) {
    const handleSortChange = (event) => {
        onSortChange(event.target.value);
    };
    return (
        <>
            <div className='sort-controls'>
                <label htmlFor="sort" style={{ marginRight: '10px' }}>Sort by: </label>
                <select 
                    id="sort" 
                    onChange={handleSortChange}
                    value={currentSort} 
                    style={{ padding: '5px', borderRadius: '4px' }}
                >
                    <option value="none">Default (Relevance)</option>
                    <option value="titleAsc">Title (A-Z)</option>
                    <option value="titleDesc">Title (Z-A)</option>
                    <option value="yearDesc">Year (Newest First)</option>
                    <option value="yearAsc">Year (Oldest First)</option>
                    {/* <option value="rating">Rating</option> */}
                </select>
            </div>
        </>
    );
}

export default SortControls;