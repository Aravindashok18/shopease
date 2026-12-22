import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories, fetchProducts, fetchProductsByCategory } from '../redux/slices/productSlice';
import {
  setCategory,
  setSearchQuery,
  setSortBy,
  setPriceRange,
  setRatingFilter,
  resetFilters,
} from '../redux/slices/filterSlice';

const FilterSidebar = () => {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.products.categories);
  const filters = useSelector((state) => state.filters);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleCategoryChange = (category) => {
    dispatch(setCategory(category));
    if (category !== 'all') {
      dispatch(fetchProductsByCategory(category));
    } else {
      dispatch(fetchProducts());
    }
  };

  const handleReset = () => {
    dispatch(resetFilters());
    dispatch(fetchProducts());
  };

  const handleSortChange = (e) => {
    dispatch(setSortBy(e.target.value));
  };

  const handlePriceChange = (e) => {
    dispatch(setPriceRange({ ...filters.priceRange, max: Number(e.target.value) }));
  };

  const handleRatingChange = (e) => {
    dispatch(setRatingFilter(Number(e.target.value)));
  };

  return (
    <aside className="w-full bg-white rounded-lg shadow-md p-6 h-fit">
      <h2 className="text-xl font-bold mb-6 text-gray-800">Filters</h2>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Search Products</label>
        <input
          type="text"
          placeholder="Search..."
          value={filters.searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Categories */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-700 mb-3">Categories</h3>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="category"
              value="all"
              checked={filters.selectedCategory === 'all'}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-4 h-4 text-blue-600"
            />
            <span className="ml-2 text-gray-700">All Products</span>
          </label>
          {categories.map((category) => (
            <label key={category} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="category"
                value={category}
                checked={filters.selectedCategory === category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="ml-2 text-gray-700 capitalize">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-700 mb-3">Price Range</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">$0</span>
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.priceRange.max}
            onChange={handlePriceChange}
            aria-label="Maximum price"
            className="flex-1 min-w-0"
          />
          <span className="text-sm text-gray-600">${filters.priceRange.max}</span>
        </div>
      </div>

      {/* Sort */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-700 mb-3">Sort By</h3>
        <select
          value={filters.sortBy}
          onChange={handleSortChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="default">Default</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="newest">Newest</option>
          <option value="rating">Highest Rating</option>
        </select>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-700 mb-3">Rating</h3>
        <select
          value={filters.ratingFilter}
          onChange={handleRatingChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="0">All Ratings</option>
          <option value="4">4 Stars & Up</option>
          <option value="3">3 Stars & Up</option>
          <option value="2">2 Stars & Up</option>
          <option value="1">1 Star & Up</option>
        </select>
      </div>

      {/* Reset */}
      <button
        onClick={handleReset}
        className="w-full btn-secondary"
      >
        Reset Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;