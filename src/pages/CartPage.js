import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const CartPage = () => {
  const { items, totalItems, totalAmount, loading, error, clearCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      await clearCart();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header Skeleton */}
          <div className="mb-8">
            <div className="h-8 bg-neutral-200 rounded-lg w-48 mb-2 animate-pulse"></div>
            <div className="h-4 bg-neutral-200 rounded-lg w-64 animate-pulse"></div>
          </div>

          {/* Cart Items Skeleton */}
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card">
                <div className="p-6">
                  <div className="flex space-x-4">
                    <div className="w-24 h-24 bg-neutral-200 rounded-lg animate-pulse"></div>
                    <div className="flex-1 space-y-3">
                      <div className="h-6 bg-neutral-200 rounded animate-pulse"></div>
                      <div className="h-4 bg-neutral-200 rounded w-3/4 animate-pulse"></div>
                      <div className="h-4 bg-neutral-200 rounded w-1/2 animate-pulse"></div>
                    </div>
                    <div className="w-20 h-6 bg-neutral-200 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Cart Error</h2>
          <p className="text-neutral-600 mb-6">{error}</p>
          <Link to="/" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gradient mb-2">Shopping Cart</h1>
            <p className="text-neutral-600">Your cart is currently empty</p>
          </div>

          {/* Empty Cart Illustration */}
          <div className="text-center py-16">
            <div className="w-32 h-32 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-8 opacity-20">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 1.5M7 13l1.5 1.5M17 21a2 2 0 100-4 2 2 0 000 4zM9 21a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Your cart is empty</h2>
            <p className="text-neutral-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. 
              Discover our fresh products and start shopping!
            </p>
            
            <div className="space-y-3 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Link to="/" className="btn-primary">
                Start Shopping
              </Link>
              <Link to="/" className="btn-secondary">
                Browse Categories
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="mt-16">
            <div className="card-gradient p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">Fast Delivery</h3>
                  <p className="text-neutral-600 text-sm">Get your groceries delivered in 30 minutes</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">Quality Guaranteed</h3>
                  <p className="text-neutral-600 text-sm">Fresh products with 100% satisfaction guarantee</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">Best Prices</h3>
                  <p className="text-neutral-600 text-sm">Competitive prices with weekly special offers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const taxAmount = totalAmount * 0.08; // 8% tax
  const finalTotal = totalAmount + taxAmount;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-2">Shopping Cart</h1>
          <p className="text-neutral-600">
            {totalItems === 1 ? '1 item' : `${totalItems} items`} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {/* Clear Cart */}
            <div className="mt-6 text-center">
              <button
                onClick={handleClearCart}
                className="text-red-600 hover:text-red-700 text-sm font-medium hover:underline transition duration-200"
              >
                Clear entire cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-neutral-900 mb-6">Order Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>{formatPrice(totalAmount)}</span>
                  </div>
                  
                  <div className="flex justify-between text-neutral-600">
                    <span>Delivery</span>
                    <span className="text-green-600 font-medium">FREE</span>
                  </div>
                  
                  <div className="flex justify-between text-neutral-600">
                    <span>Tax (8%)</span>
                    <span>{formatPrice(taxAmount)}</span>
                  </div>
                  
                  <div className="border-t border-neutral-200 pt-4">
                    <div className="flex justify-between text-xl font-bold text-neutral-900">
                      <span>Total</span>
                      <span className="text-gradient">{formatPrice(finalTotal)}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 space-y-3">
                  <Link
                    to="/checkout"
                    className="w-full btn-primary text-center block"
                  >
                    Proceed to Checkout
                  </Link>
                  
                  <Link
                    to="/"
                    className="w-full btn-secondary text-center block"
                  >
                    Continue Shopping
                  </Link>
                </div>

                {/* Security Notice */}
                <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-primary-800">Secure Checkout</p>
                      <p className="text-xs text-primary-600">SSL encrypted and secure</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage; 