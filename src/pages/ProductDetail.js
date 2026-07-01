import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiArrowLeft, FiShoppingCart, FiHeart, FiStar } from 'react-icons/fi';
import { fetchProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../redux/slices/wishlistSlice';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedProduct, loading } = useSelector((state) => state.products);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item) => item.id === parseInt(id));
  const [quantity, setQuantity] = React.useState(1);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [id, dispatch]);

  if (loading) return <LoadingSpinner />;
  if (!selectedProduct) return <div className="text-center py-12">Product not found</div>;

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: selectedProduct.id,
        title: selectedProduct.title,
        price: selectedProduct.price,
        image: selectedProduct.image,
        quantity,
      })
    );
    alert('Added to cart!');
  };

  const handleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(selectedProduct.id));
    } else {
      dispatch(
        addToWishlist({
          id: selectedProduct.id,
          title: selectedProduct.title,
          price: selectedProduct.price,
          image: selectedProduct.image,
          rating: selectedProduct.rating,
        })
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-6 transition"
      >
        <FiArrowLeft />
        <span>Back to Products</span>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg shadow-lg p-8">
        {/* Image */}
        <div className="flex items-center justify-center bg-gray-100 rounded-lg h-96">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{selectedProduct.title}</h1>

          {/* Rating */}
          {selectedProduct.rating && (
            <div className="flex items-center mb-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`${
                      i < Math.round(selectedProduct.rating.rate)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="ml-2 text-gray-600">
                {selectedProduct.rating.rate} ({selectedProduct.rating.count} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <div className="text-4xl font-bold text-blue-600 mb-4">
            ${selectedProduct.price.toFixed(2)}
          </div>

          {/* Description */}
          <p className="text-gray-600 text-lg mb-6">{selectedProduct.description}</p>

          {/* Category */}
          <div className="mb-6">
            <span className="badge">{selectedProduct.category}</span>
          </div>

          {/* Quantity */}
          <div className="flex items-center space-x-4 mb-6">
            <label className="text-gray-700 font-semibold">Quantity:</label>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100"
              >
                -
              </button>
              <span className="px-6 py-2 font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 btn-primary flex items-center justify-center gap-2 text-lg py-3"
            >
              <FiShoppingCart />
              Add to Cart
            </button>
            <button
              onClick={handleWishlist}
              className={`px-6 py-3 rounded-lg transition duration-300 font-semibold text-lg ${
                isInWishlist
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              <FiHeart className="text-2xl" />
            </button>
          </div>

          {/* Info */}
          <div className="mt-8 pt-8 border-t border-gray-300 space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">✓ Free Shipping</span>
              <span className="text-gray-600">✓ 30-Day Returns</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">✓ Secure Payment</span>
              <span className="text-gray-600">✓ 1-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;