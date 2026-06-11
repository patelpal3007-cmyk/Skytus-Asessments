function Sidebar({
  search,
  setSearch,
  category,
  setCategory,
  priceRange,
  setPriceRange,
  searchRef,
  clearFilters,
}) {
  return (
    <aside className="sidebar">
      <h2>Filters</h2>

      <label>Search</label>
      <input
        ref={searchRef}
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <label>Category</label>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Home & Living">Home & Living</option>
        <option value="Accessories">Accessories</option>
      </select>

      <label>Price Range</label>
      <select
        value={priceRange}
        onChange={(e) => setPriceRange(e.target.value)}
      >
        <option value="All">All Prices</option>
        <option value="0-50">$0 - $50</option>
        <option value="51-100">$51 - $100</option>
        <option value="101-300">$101 - $300</option>
      </select>

      <button onClick={clearFilters}>Clear Filters</button>
    </aside>
  );
}

export default Sidebar;