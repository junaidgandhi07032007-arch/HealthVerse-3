import { useState } from "react";
import { Search } from "lucide-react";
import { medicineCategories, medicines } from "../data.js";
import { useCart } from "../context/CartContext.jsx";
import MedicineCard from "../components/MedicineCard.jsx";

export default function Medicines() {
  const { cartLines, addToCart } = useCart();

  const [searchText, setSearchText] = useState(""); // what is typed in the box
  const [searchTerm, setSearchTerm] = useState(""); // applied when Search is clicked
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // 1. filter by category and search term
  let results = medicines.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const text = (item.name + " " + item.desc).toLowerCase();
    const matchesSearch = text.includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 2. sort by price (filter() gave us a new array, so sorting it is safe)
  if (sortBy === "low") results.sort((a, b) => a.price - b.price);
  if (sortBy === "high") results.sort((a, b) => b.price - a.price);

  function handleSearch(e) {
    e.preventDefault();
    setSearchTerm(searchText.trim());
  }

  function resetFilters() {
    setSearchText("");
    setSearchTerm("");
    setCategory("All");
    setSortBy("default");
  }

  // how many of an item are already in the cart
  function qtyInCart(id) {
    const line = cartLines.find((l) => l.id === id);
    return line ? line.qty : 0;
  }

  return (
    <div className="page-header-wrap">
      <div className="page-header">
        <h1>Medicine Store</h1>
        <p>Browse products and add them to your cart.</p>
      </div>

      <section className="section">

        <form className="store-toolbar" onSubmit={handleSearch}>
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search medicines..."
            aria-label="Search medicines"
          />
          <button type="submit" className="btn btn-primary btn-small">
            <Search size={16} /> Search
          </button>

          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="All">All categories</option>
            {medicineCategories.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort by price">
            <option value="default">Sort: Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

          <button type="button" className="btn btn-outline btn-small" onClick={resetFilters}>
            Reset
          </button>
        </form>

        <p className="muted results-count" role="status">
          Showing {results.length} of {medicines.length} products
        </p>

        <div className="grid grid-4">
          {results.map((item) => (
            <MedicineCard
              key={item.id}
              medicine={item}
              qtyInCart={qtyInCart(item.id)}
              onAdd={addToCart}
            />
          ))}

          {results.length === 0 && (
            <div className="empty-state">
              <p>No medicines match your search.</p>
              <button className="btn btn-primary" onClick={resetFilters}>Clear search and filters</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
