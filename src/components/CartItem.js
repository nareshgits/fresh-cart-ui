import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart } = useCart();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return;
    
    setIsUpdating(true);
    try {
      await updateCartItem(item.id, newQuantity);
    } catch (error) {
      console.error('Error updating cart item:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    setIsRemoving(true);
    try {
      await removeFromCart(item.id);
    } catch (error) {
      console.error('Error removing cart item:', error);
      setIsRemoving(false);
    }
  };

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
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

  return (
    <div className={`card hover-lift ${isRemoving ? 'opacity-50' : ''}`}>
      <div className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          {/* Product Image */}
          <div className="flex-shrink-0 w-full sm:w-24 h-24 bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-lg flex items-center justify-center overflow-hidden relative">
            {!imageError ? (
              <img
                src={item.productImageUrl}
                alt={item.productName}
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-110${imageLoaded ? ' loaded' : ''}`}
                onError={() => setImageError(true)}
                onLoad={() => setImageLoaded(true)}
                loading="lazy"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full w-full text-neutral-400">
                <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center mb-1">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-xs">No image</p>
              </div>
            )}
            
            {/* Category Badge */}
            {item.productCategory && (
              <div className="absolute top-1 left-1">
                <span className={`badge text-xs px-1.5 py-0.5 rounded-full font-medium ${getCategoryColor(item.productCategory)}`}>
                  {item.productCategory}
                </span>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1 mb-2 sm:mb-0">
                <h3 className="text-lg font-semibold text-neutral-900 mb-1 line-clamp-2">
                  {item.productName}
                </h3>
                
                {item.productDescription && (
                  <p className="text-sm text-neutral-600 mb-2 line-clamp-2">
                    {item.productDescription}
                  </p>
                )}
                
                <div className="flex items-center space-x-2 text-sm text-neutral-500">
                  <span>{formatPrice(item.productPrice)} each</span>
                  <span>•</span>
                  <span className="text-gradient font-semibold">
                    {formatPrice(item.subtotal)} total
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="text-right sm:ml-4">
                <div className="text-xl font-bold text-gradient">
                  {formatPrice(item.subtotal)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-4 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
          {/* Quantity Controls */}
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-neutral-700">Quantity:</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={isUpdating || item.quantity <= 1}
                className="p-2 rounded-full bg-primary-100 text-primary-700 hover:bg-primary-200 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              
              <span className="w-12 text-center font-semibold text-neutral-900 bg-neutral-100 py-2 rounded-lg">
                {isUpdating ? (
                  <div className="flex justify-center">
                    <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : (
                  item.quantity
                )}
              </span>
              
              <button
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={isUpdating}
                className="p-2 rounded-full bg-primary-100 text-primary-700 hover:bg-primary-200 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Remove Button */}
          <button
            onClick={handleRemove}
            disabled={isRemoving}
            className="flex items-center justify-center space-x-2 px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-red-200 hover:border-red-300"
          >
            {isRemoving ? (
              <>
                <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm font-medium">Removing...</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="text-sm font-medium">Remove</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem; 