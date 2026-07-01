import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiTrash2, FiArrowLeft, FiShoppingCart } from 'react-icons/fi';
import { removeFromWishlist, clearWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';

const Wishlist = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.wishlist.items);

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
  };

  const handleAddToCart = (item) => {
    dispatch(
      addToCart({
        id: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
      })
    );
    alert('Added to cart!');
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Wishlist is Empty</h2>
        <p className="text-gray-600 mb-6">Add your favorite products to your wishlist!</p>
        <Link to="/" className="btn-primary inline-flex items-center space-x-2">
          <FiArrowLeft />
          <span>Continue Shopping</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Wishlist ({items.length})</h1>
        {items.length > 0 && (
          <button
            onClick={() => dispatch(clearWishlist())}
            className="btn-danger"
          >
            Clear Wishlist
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="card">
            <div className="h-64 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <Link
              to={`/product/${item.id}`}
              className="font-semibold text-gray-800 hover:text-blue-600 transition truncate block mb-2"
            >
              {item.title}
            </Link>

            {item.rating && (
              <div className="text-sm text-gray-600 mb-2">
                ⭐ {item.rating.rate} ({item.rating.count} reviews)
              </div>
            )}

            <div className="text-2xl font-bold text-blue-600 mb-4">${item.price.toFixed(2)}</div>

            <div className="flex gap-2">
              <button
                onClick={() => handleAddToCart(item)}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <FiShoppingCart />
                Add to Cart
              </button>
              <button
                onClick={() => handleRemove(item.id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;