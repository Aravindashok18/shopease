import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const { items, loading, error } = useSelector((state) => state.products);
  const { searchQuery, sortBy, priceRange, ratingFilter } = useSelector(
    (state) => state.filters
  );

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let products = [...items];

    // Search filter
    if (searchQuery) {
      products = products.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Price filter
    products = products.filter((p) => p.price >= priceRange.min && p.price <= priceRange.max);

    // Rating filter
    if (ratingFilter > 0) {
      products = products.filter((p) => p.rating && p.rating.rate >= ratingFilter);
    }

    // Sort
    if (sortBy === 'price-low-high') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      products.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      products.sort((a, b) => b.id - a.id);
    } else if (sortBy === 'rating') {
      products.sort(
        (a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)
      );
    }

    return products;
  }, [items, searchQuery, sortBy, priceRange, ratingFilter]);

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 text-lg">Error loading products: {error}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar */}
      <FilterSidebar />

      {/* Main Content */}
      <div className="lg:col-span-3">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Our Products</h1>
          <p className="text-gray-600">
            Showing {filteredProducts.length} products
          </p>
        </div>

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Products Grid */}
        {!loading && filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          !loading && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products found</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Home;