import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any auth headers here if needed
    // config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Handle common error responses
    const message = error.response?.data?.message || 
                   error.response?.data || 
                   error.message || 
                   'An error occurred';
    
    throw new Error(message);
  }
);

// Product API
export const productAPI = {
  // Get all products
  getAllProducts: () => api.get('/products'),
  
  // Get products by category
  getProductsByCategory: (category) => api.get(`/products/${category.toLowerCase()}`),
  
  // Search products
  searchProducts: (searchTerm) => api.get(`/products/search?name=${encodeURIComponent(searchTerm)}`),
  
  // Create product (admin)
  createProduct: (productData) => api.post('/products', productData),
  
  // Update product (admin)
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  
  // Delete product (admin)
  deleteProduct: (id) => api.delete(`/products/${id}`)
};

// Cart API
export const cartAPI = {
  // Get user's cart
  getCart: (userId) => api.get(`/cart?userId=${userId}`),
  
  // Add item to cart
  addToCart: (cartData) => api.post('/cart', cartData),
  
  // Update cart item quantity
  updateCartItem: (itemId, userId, updateData) => 
    api.put(`/cart/${itemId}?userId=${userId}`, updateData),
  
  // Remove item from cart
  removeFromCart: (itemId, userId) => 
    api.delete(`/cart/${itemId}?userId=${userId}`),
  
  // Clear entire cart
  clearCart: (userId) => api.delete(`/cart/clear?userId=${userId}`),
  
  // Get cart item count
  getCartItemCount: (userId) => api.get(`/cart/count?userId=${userId}`),
  
  // Check if product is in cart
  checkProductInCart: (userId, productId) => 
    api.get(`/cart/check?userId=${userId}&productId=${productId}`)
};

// Order API
export const orderAPI = {
  // Process checkout
  processCheckout: (checkoutData) => api.post('/order/checkout', checkoutData),
  
  // Get order by ID
  getOrder: (orderId) => api.get(`/order/${orderId}`),
  
  // Get user's orders
  getUserOrders: (userId) => api.get(`/order/user/${userId}`),
  
  // Update order status (admin)
  updateOrderStatus: (orderId, status) => 
    api.put(`/order/${orderId}/status?status=${status}`),
  
  // Cancel order
  cancelOrder: (orderId, userId) => 
    api.delete(`/order/${orderId}/cancel?userId=${userId}`),
  
  // Get user's order count
  getUserOrderCount: (userId) => api.get(`/order/user/${userId}/count`)
};

// Export default api instance for custom requests
export default api; 