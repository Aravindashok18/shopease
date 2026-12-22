import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { addToCart } from '../redux/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../redux/slices/wishlistSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      })
    );
  };

  const handleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(
        addToWishlist({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          rating: product.rating,
        })
      );
    }
  };

  return (
    <div className="card">
      {/* Image Container */}
      <div className="relative mb-4 h-64 bg-gray-100 rounded-lg overflow-hidden group">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain group-hover:scale-110 transition duration-300"
          />
        </Link>
        {product.discount && (
          <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
            -{product.discount}%
          </div>
        )}
      </div>

      {/* Product Info */}
      <Link to={`/product/${product.id}`}>
        <h3 className="font-semibold text-gray-800 mb-2 truncate hover:text-blue-600 transition">
          {product.title}
        </h3>
      </Link>

      {/* Rating */}
      {product.rating && (
        <div className="flex items-center mb-2 text-sm text-gray-600">
          <FiStar className="text-yellow-400 mr-1" />
          <span>{product.rating.rate}</span>
          <span className="text-gray-400 ml-2">({product.rating.count} reviews)</span>
        </div>
      )}

      {/* Price */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl font-bold text-blue-600">${product.price.toFixed(2)}</div>
        {product.originalPrice && (
          <span className="text-sm text-gray-500 line-through">
            ${product.originalPrice.toFixed(2)}
          </span>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleAddToCart}
          className="flex-1 btn-primary flex items-center justify-center gap-2"
        >
          <FiShoppingCart />
          Add to Cart
        </button>
        <button
          onClick={handleWishlist}
          aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`px-4 py-2 rounded-lg transition duration-300 font-semibold ${
            isInWishlist
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          <FiHeart className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;