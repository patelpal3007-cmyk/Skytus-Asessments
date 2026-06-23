import { useEffect, useRef } from "react";

function SearchFilter({
  search,
  setSearch,
  category,
  setCategory,
  price,
  setPrice
}) {
  const searchInputRef = useRef(null);

  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  return (
    <div className="filter-box">
      <input
        ref={searchInputRef}
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Mobile">Mobile</option>
        <option value="Laptop">Laptop</option>
        <option value="Accessories">Accessories</option>
      </select>

      <select value={price} onChange={(e) => setPrice(e.target.value)}>
        <option value="All">All Prices</option>
        <option value="low">Below ₹5000</option>
        <option value="medium">₹5000 - ₹60000</option>
        <option value="high">Above ₹60000</option>
      </select>
    </div>
  );
}

export default SearchFilter;