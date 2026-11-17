import { useState } from 'react';

function ProductFilter() {
  // 1. Initial inventory of wacky groceries
  const products = [
    { id: 1, name: 'Cow Wings', price: 25, category: 'Poultry-ish', rating: 4.8, inStock: true },
    { id: 2, name: 'Fish Hands', price: 12, category: 'Seafood', rating: 3.5, inStock: false },
    { id: 3, name: 'Dehydrated Water', price: 99, category: 'Beverages', rating: 5.0, inStock: true },
    { id: 4, name: 'Boneless Bananas', price: 4, category: 'Produce', rating: 4.2, inStock: true },
    { id: 5, name: 'Deep-Fried Air', price: 2, category: 'Snacks', rating: 2.1, inStock: false },
    { id: 6, name: 'Cat Whisker Pasta', price: 18, category: 'Produce', rating: 4.6, inStock: true },
  ];

  // 2. State management matching the screenshot
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 100,
  });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Helper to update specific filter object values
  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Helper to clear filters back to default
  const clearFilters = () => {
    setFilters({ minPrice: 0, maxPrice: 100 });
    setSortBy('name');
    setSortOrder('asc');
  };

  // 3. Chain Filter and Sort operations dynamically
  const filteredAndSortedProducts = products
    .filter((product) => product.price >= filters.minPrice && product.price <= filters.maxPrice)
    .sort((a, b) => {
      let valueA = a[sortBy];
      let valueB = b[sortBy];

      if (typeof valueA === 'string') {
        valueA = valueA.toLowerCase();
        valueB = valueB.toLowerCase();
      }

      if (valueA < valueB) return sortOrder === 'asc' ? -1 : 1;
      if (valueA > valueB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

  return (
    <div className="product-filter-container">
      <h2>Wacky Grocery Market 🛒</h2>

      {/* Price Range Filter Inputs */}
      <div className="price-range">
        <label>
          Min Price: $
          <input
            type="number"
            value={filters.minPrice}
            onChange={(e) => updateFilter('minPrice', Number(e.target.value))}
          />
        </label>

        <label>
          Max Price: $
          <input
            type="number"
            value={filters.maxPrice}
            onChange={(e) => updateFilter('maxPrice', Number(e.target.value))}
          />
        </label>
      </div>

      <button onClick={clearFilters}>Clear Filters</button>

      {/* Sorting Controls */}
      <div className="sort-controls">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Name</option>
          <option value="price">Price</option>
          <option value="rating">Rating</option>
        </select>

        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {/* Results Counter Info */}
      <div className="results-info">
        <p>
          Showing {filteredAndSortedProducts.length} of {products.length} products
        </p>
      </div>

      {/* Product List Grid */}
      <div className="product-grid">
        {filteredAndSortedProducts.length > 0 ? (
          filteredAndSortedProducts.map((product) => (
            <div key={product.id} className="product-card">
              <h4>{product.name}</h4>
              <p className="price">${product.price}</p>
              <p className="category">{product.category}</p>
              <p className="rating">⭐ {product.rating}</p>

              <div className="stock-status">
                {product.inStock ? (
                  <span className="in-stock">✅ In Stock</span>
                ) : (
                  <span className="out-of-stock">❌ Out of Stock</span>
                )}
              </div>

              <button disabled={!product.inStock}>
                {product.inStock ? 'Add to Cart' : 'Notify When Available'}
              </button>
            </div>
          ))
        ) : (
          <div className="no-results">
            <h3>No products found</h3>
            <p>Try adjusting your filters or search terms</p>
            <button onClick={clearFilters}>Reset Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductFilter;