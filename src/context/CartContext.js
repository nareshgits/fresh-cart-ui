import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { cartAPI } from '../services/api';

// Initial state
const initialState = {
  items: [],
  totalItems: 0,
  totalAmount: 0,
  loading: false,
  error: null,
  userId: 'user123' // Default user for demo - in real app this would come from auth
};

// Action types
const CartActions = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_CART: 'SET_CART',
  ADD_ITEM: 'ADD_ITEM',
  UPDATE_ITEM: 'UPDATE_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  CLEAR_CART: 'CLEAR_CART',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Reducer function
const cartReducer = (state, action) => {
  switch (action.type) {
    case CartActions.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };
    
    case CartActions.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    
    case CartActions.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    
    case CartActions.SET_CART:
      return {
        ...state,
        items: action.payload.items || [],
        totalItems: action.payload.totalItems || 0,
        totalAmount: action.payload.totalAmount || 0,
        loading: false,
        error: null
      };
    
    case CartActions.ADD_ITEM:
      return {
        ...state,
        loading: false,
        error: null
      };
    
    case CartActions.UPDATE_ITEM:
      return {
        ...state,
        loading: false,
        error: null
      };
    
    case CartActions.REMOVE_ITEM:
      return {
        ...state,
        loading: false,
        error: null
      };
    
    case CartActions.CLEAR_CART:
      return {
        ...state,
        items: [],
        totalItems: 0,
        totalAmount: 0,
        loading: false,
        error: null
      };
    
    default:
      return state;
  }
};

// Create context
const CartContext = createContext();

// Context provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart on mount
  useEffect(() => {
    loadCart();
  }, []);

  // Load cart from API
  const loadCart = async () => {
    try {
      dispatch({ type: CartActions.SET_LOADING, payload: true });
      const cartData = await cartAPI.getCart(state.userId);
      dispatch({ type: CartActions.SET_CART, payload: cartData });
    } catch (error) {
      dispatch({ type: CartActions.SET_ERROR, payload: error.message });
    }
  };

  // Add item to cart
  const addToCart = async (productId, quantity = 1) => {
    try {
      dispatch({ type: CartActions.SET_LOADING, payload: true });
      await cartAPI.addToCart({
        productId,
        userId: state.userId,
        quantity
      });
      dispatch({ type: CartActions.ADD_ITEM });
      // Reload cart to get updated data
      await loadCart();
    } catch (error) {
      dispatch({ type: CartActions.SET_ERROR, payload: error.message });
    }
  };

  // Update item quantity
  const updateCartItem = async (itemId, quantity) => {
    try {
      dispatch({ type: CartActions.SET_LOADING, payload: true });
      await cartAPI.updateCartItem(itemId, state.userId, { quantity });
      dispatch({ type: CartActions.UPDATE_ITEM });
      // Reload cart to get updated data
      await loadCart();
    } catch (error) {
      dispatch({ type: CartActions.SET_ERROR, payload: error.message });
    }
  };

  // Remove item from cart
  const removeFromCart = async (itemId) => {
    try {
      dispatch({ type: CartActions.SET_LOADING, payload: true });
      await cartAPI.removeFromCart(itemId, state.userId);
      dispatch({ type: CartActions.REMOVE_ITEM });
      // Reload cart to get updated data
      await loadCart();
    } catch (error) {
      dispatch({ type: CartActions.SET_ERROR, payload: error.message });
    }
  };

  // Clear entire cart
  const clearCart = async () => {
    try {
      dispatch({ type: CartActions.SET_LOADING, payload: true });
      await cartAPI.clearCart(state.userId);
      dispatch({ type: CartActions.CLEAR_CART });
    } catch (error) {
      dispatch({ type: CartActions.SET_ERROR, payload: error.message });
    }
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: CartActions.CLEAR_ERROR });
  };

  // Check if product is in cart
  const isInCart = (productId) => {
    return state.items.some(item => item.productId === productId);
  };

  // Get item quantity in cart
  const getItemQuantity = (productId) => {
    const item = state.items.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  };

  const value = {
    // State
    ...state,
    // Actions
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    loadCart,
    clearError,
    // Utilities
    isInCart,
    getItemQuantity
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext; 