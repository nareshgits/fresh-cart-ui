import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      await addToCart(product.id, 1);
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getCategoryColor = (category) => {
    switch (category.toLowerCase()) {
      case 'fruits':
        return 'bg-gradient-to-r from-pink-100 to-purple-100 text-primary-700';
      case 'vegetables':
        return 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700';
      case 'dairy':
        return 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700';
      case 'beverages':
        return 'bg-gradient-to-r from-orange-100 to-amber-100 text-secondary-700';
      default:
        return 'bg-gradient-to-r from-neutral-100 to-gray-100 text-neutral-700';
    }
  };

  const inCart = isInCart(product.id);
  const quantity = getItemQuantity(product.id);

  return (
    <div className="card hover-lift hover-glow group">
      {/* Image Container */}
      <div className="relative h-48 bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center overflow-hidden">
        {!imageError ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-110${imageLoaded ? ' loaded' : ''}`}
            onError={() => setImageError(true)}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full w-full text-neutral-400">
            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-xs text-center">Image not available</p>
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className={`badge text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(product.category)}`}>
            {product.category}
          </span>
        </div>

        {/* In Cart Indicator */}
        {inCart && (
          <div className="absolute top-3 right-3">
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center animate-pulse-soft">
              {quantity}
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-neutral-900 group-hover:text-primary-700 transition duration-200 line-clamp-1">
            {product.name}
          </h3>
          <div className="text-lg font-bold text-gradient ml-2">
            {formatPrice(product.price)}
          </div>
        </div>
        
        <p className="text-sm text-neutral-600 mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Action Button */}
        <button
          onClick={handleAddToCart}
          disabled={loading}
          className={`w-full font-medium py-2.5 px-4 rounded-lg transition duration-200 
            ${inCart 
              ? 'btn-orange' 
              : 'btn-primary'
            } disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100`}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="spinner mr-2"></div>
              Adding...
            </div>
          ) : inCart ? (
            <div className="flex items-center justify-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add More ({quantity} in cart)
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 1.5M7 13l1.5 1.5" />
              </svg>
              Add to Cart
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard; 