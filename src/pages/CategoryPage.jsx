import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, ArrowUpDown, RefreshCw, Star, X } from 'lucide-react';

export default function CategoryPage() {
  const { products, getRecommendations } = useApp();
  const location = useLocation();

  // Parse query parameters
  const queryParams = new URLSearchParams(location.search);
  const searchQ = queryParams.get('q') || '';
  const categoryQ = queryParams.get('category') || 'All';
  const dealsQ = queryParams.get('deals') === 'true';

  // Filters State
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);
  const [excludeOutOfStock, setExcludeOutOfStock] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Reset filters when category or search changes
  useEffect(() => {
    setMaxPrice(1000);
    setMinRating(0);
    setExcludeOutOfStock(false);
    setSortBy('featured');
  }, [searchQ, categoryQ, dealsQ]);

  // Apply filters and search
  let filteredProducts = products.filter(product => {
    // 1. Search term match
    if (searchQ) {
      const q = searchQ.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    // 2. Category match
    if (categoryQ !== 'All') {
      if (product.category.toLowerCase() !== categoryQ.toLowerCase()) return false;
    }

    // 3. Deals check
    if (dealsQ) {
      if (!product.originalPrice) return false;
    }

    // 4. Price filter
    if (product.price > maxPrice) return false;

    // 5. Rating filter
    if (product.rating < minRating) return false;

    // 6. Availability filter
    if (excludeOutOfStock && product.stock === 0) return false;

    return true;
  });

  // Apply Sorting
  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else {
    // Featured (default): sort by stock and original order
    filteredProducts.sort((a, b) => b.stock - a.stock);
  }

  const handleResetFilters = () => {
    setMaxPrice(1000);
    setMinRating(0);
    setExcludeOutOfStock(false);
    setSortBy('featured');
  };

  const recommendedFallback = getRecommendations(4);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
      
      {/* Title / Info bar */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold font-outfit text-gray-900 dark:text-white">
            {searchQ ? `Search Results for "${searchQ}"` : categoryQ !== 'All' ? categoryQ : dealsQ ? "Hot Daily Deals" : "Explore All Products"}
          </h1>
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Showing {filteredProducts.length} items
          </p>
        </div>

        {/* Sort & Mobile filter trigger */}
        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-slate-800 text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm text-gray-700 dark:text-slate-200 cursor-pointer"
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-1.5 shadow-sm">
            <ArrowUpDown size={14} className="text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold text-gray-750 dark:text-slate-200 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Avg. Customer Review</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-8 items-start">
        
        {/* ================= SIDEBAR FILTERS (DESKTOP) ================= */}
        <aside className="w-64 hidden md:block shrink-0 bg-white dark:bg-slate-800 p-6 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-sm space-y-6 sticky top-24">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-700 pb-3">
            <h2 className="font-bold text-gray-900 dark:text-white text-sm uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal size={16} /> Filters
            </h2>
            <button 
              onClick={handleResetFilters}
              className="text-xs font-bold text-flipkart-blue dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw size={10} /> Clear
            </button>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Max Price</h3>
            <input 
              type="range"
              min="10"
              max="1000"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-flipkart-blue"
            />
            <div className="flex items-center justify-between text-xs font-extrabold text-gray-700 dark:text-slate-300">
              <span>$10</span>
              <span className="px-2.5 py-1 bg-flipkart-blue/10 dark:bg-blue-500/10 text-flipkart-blue dark:text-blue-400 rounded-lg">${maxPrice}</span>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Customer Rating</h3>
            <div className="space-y-2">
              {[4, 3, 2].map((stars) => (
                <button
                  key={stars}
                  onClick={() => setMinRating(stars)}
                  className={`w-full flex items-center gap-2 text-xs py-1.5 px-2.5 rounded-lg border text-left cursor-pointer transition ${
                    minRating === stars 
                      ? "bg-flipkart-blue/5 border-flipkart-blue/50 text-flipkart-blue font-bold dark:bg-blue-500/5 dark:border-blue-500/50 dark:text-blue-400" 
                      : "border-transparent text-gray-650 hover:bg-gray-50 dark:text-slate-350 dark:hover:bg-slate-750"
                  }`}
                >
                  <span className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} className={i < stars ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-slate-600"} />
                    ))}
                  </span>
                  <span>& Up</span>
                </button>
              ))}
            </div>
          </div>

          {/* Availability Checkbox */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Availability</h3>
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-750 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={excludeOutOfStock}
                onChange={(e) => setExcludeOutOfStock(e.target.checked)}
                className="rounded text-flipkart-blue focus:ring-flipkart-blue h-4 w-4 border-gray-350 dark:border-slate-600 dark:bg-slate-900"
              />
              <span>Exclude Out of Stock</span>
            </label>
          </div>
        </aside>

        {/* ================= PRODUCT GRID ================= */}
        <main className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Fallback State */
            <div className="text-center py-16 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-sm p-8 max-w-2xl mx-auto space-y-6">
              <div className="text-4xl">🔍</div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold font-outfit text-gray-900 dark:text-white">No products match your criteria</h2>
                <p className="text-sm text-gray-550 dark:text-slate-400">
                  Try adjusting your price range, clearing ratings filters, or searching for a different keyword.
                </p>
              </div>
              <div>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 bg-flipkart-blue hover:bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-500/10 cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>

              {/* Recommendations Shelf in Fallback */}
              <div className="pt-8 border-t border-gray-100 dark:border-slate-700 text-left">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">You might be interested in these featured items:</h3>
                <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-4">
                  {recommendedFallback.slice(0, 2).map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ================= MOBILE FILTERS DRAWER ================= */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs md:hidden">
          <div className="w-80 h-full bg-white dark:bg-slate-800 p-6 flex flex-col justify-between shadow-2xl border-l border-gray-250 dark:border-slate-700">
            <div className="space-y-6 overflow-y-auto pr-1">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-700 pb-3">
                <h2 className="font-bold text-gray-900 dark:text-white text-sm uppercase tracking-wider">Filters</h2>
                <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-slate-200"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Price */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Max Price</h3>
                <input 
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-1 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-flipkart-blue"
                />
                <div className="flex items-center justify-between text-xs font-extrabold text-gray-700 dark:text-slate-350">
                  <span>$10</span>
                  <span className="px-2.5 py-1 bg-flipkart-blue/10 dark:bg-blue-500/10 text-flipkart-blue dark:text-blue-400 rounded-lg">${maxPrice}</span>
                </div>
              </div>

              {/* Ratings */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Customer Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2].map((stars) => (
                    <button
                      key={stars}
                      onClick={() => setMinRating(stars)}
                      className={`w-full flex items-center gap-2 text-xs py-1.5 px-2.5 rounded-lg border text-left cursor-pointer transition ${
                        minRating === stars 
                          ? "bg-flipkart-blue/5 border-flipkart-blue/50 text-flipkart-blue font-bold dark:bg-blue-500/5 dark:border-blue-500/50 dark:text-blue-400" 
                          : "border-transparent text-gray-650 hover:bg-gray-50 dark:text-slate-350 dark:hover:bg-slate-750"
                      }`}
                    >
                      <span className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={12} className={i < stars ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-slate-600"} />
                        ))}
                      </span>
                      <span>& Up</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Availability</h3>
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-750 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={excludeOutOfStock}
                    onChange={(e) => setExcludeOutOfStock(e.target.checked)}
                    className="rounded text-flipkart-blue focus:ring-flipkart-blue h-4 w-4 border-gray-350 dark:border-slate-600 dark:bg-slate-900"
                  />
                  <span>Exclude Out of Stock</span>
                </label>
              </div>
            </div>

            {/* Apply & Reset Buttons */}
            <div className="pt-6 border-t border-gray-150 dark:border-slate-700 flex gap-4">
              <button
                onClick={handleResetFilters}
                className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-750 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-650 rounded-xl font-bold text-xs cursor-pointer"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-flipkart-blue hover:bg-blue-600 text-white rounded-xl font-bold text-xs cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
