import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="text-center py-16">
      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-2xl text-gray-600 mb-8">Page Not Found</p>
      <p className="text-gray-500 mb-8">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary inline-flex items-center space-x-2">
        <FiArrowLeft />
        <span>Go Back Home</span>
      </Link>
    </div>
  );
};

export default NotFound;