# FreshMart - React Frontend

A modern, responsive React frontend for the FreshMart grocery store application. Built with React, Tailwind CSS, and integrated with a Spring Boot backend.

## 🌟 Features

### ✅ **Completed Features**
- **Product Listing**: Browse all products with beautiful card-based layout
- **Category Filtering**: Filter products by Fruits, Vegetables, Dairy, and Beverages
- **Search Functionality**: Search products by name and description
- **Shopping Cart**: Add, update, and remove items from cart
- **Real-time Cart Updates**: Live cart count and totals
- **Responsive Design**: Mobile-first design that works on all devices
- **Context API State Management**: Centralized cart state management
- **Error Handling**: Comprehensive error handling and user feedback
- **Loading States**: Beautiful loading indicators throughout the app

### 🎨 **UI/UX Features**
- **Modern Design**: Clean, professional design with Tailwind CSS
- **Interactive Elements**: Hover effects, transitions, and animations
- **Accessible**: Keyboard navigation and screen reader friendly
- **Mobile Responsive**: Optimized for mobile, tablet, and desktop
- **Empty States**: Meaningful empty states for cart and search results

## 🛠️ Technology Stack

- **React 18** - Latest React with hooks and functional components
- **React Router DOM 6** - Client-side routing
- **Axios** - HTTP client for API communication
- **Tailwind CSS 3** - Utility-first CSS framework
- **Context API** - State management for cart functionality
- **React Scripts** - Build tooling and development server

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Navbar.js        # Navigation bar with cart indicator
│   ├── Footer.js        # Application footer
│   ├── ProductCard.js   # Individual product display
│   └── CartItem.js      # Cart item with quantity controls
├── pages/               # Page components (routes)
│   ├── ProductListingPage.js  # Main products page
│   └── CartPage.js      # Shopping cart page
├── context/             # React Context providers
│   └── CartContext.js   # Cart state management
├── services/            # API service layer
│   └── api.js          # Axios configuration and API calls
├── App.js              # Main application component
├── index.js            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16 or higher
- npm or yarn package manager
- Running Spring Boot backend (on http://localhost:8080)

### Installation

1. **Clone and navigate to the frontend directory:**
   ```bash
   cd grocery-store-ui
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file (optional):**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if you need to customize the API URL.

4. **Start the development server:**
   ```bash
   npm start
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Other Available Scripts

```bash
# Run tests
npm test

# Build for production
npm run build

# Serve production build locally
npx serve -s build
```

## 📱 Pages and Features

### 🏠 **Product Listing Page** (`/`)
- **Grid Layout**: Responsive product grid (1-4 columns based on screen size)
- **Category Filters**: Quick filter buttons for product categories
- **Search Bar**: Real-time search with clear functionality
- **Product Cards**: Rich product information with images, prices, and descriptions
- **Add to Cart**: One-click add to cart with loading states
- **Cart Status**: Shows if product is already in cart and quantity

### 🛒 **Cart Page** (`/cart`)
- **Cart Items**: Detailed list of cart items with images
- **Quantity Controls**: Increase/decrease quantity with validation
- **Remove Items**: Remove individual items or clear entire cart
- **Price Calculations**: Subtotals, tax, and total calculations
- **Order Summary**: Sticky sidebar with order totals
- **Empty State**: Friendly empty cart message with call-to-action
- **Checkout Ready**: Placeholder for checkout integration

### 🧭 **Navigation**
- **Sticky Header**: Always accessible navigation
- **Cart Indicator**: Live cart count badge
- **Mobile Menu**: Responsive navigation for mobile devices
- **Active States**: Visual indication of current page

## 🎯 API Integration

### **Backend Communication**
The frontend communicates with the Spring Boot backend through these endpoints:

```javascript
// Products
GET /api/products              // Get all products
GET /api/products/{category}   // Get products by category  
GET /api/products/search       // Search products

// Cart
GET /api/cart                 // Get user's cart
POST /api/cart                // Add item to cart
PUT /api/cart/{itemId}        // Update cart item quantity
DELETE /api/cart/{itemId}     // Remove cart item
DELETE /api/cart/clear        // Clear entire cart
```

### **Error Handling**
- Network error handling with user-friendly messages
- API error response handling
- Retry mechanisms for failed requests
- Loading states during API calls

## 🎨 Styling and Design

### **Tailwind CSS**
- **Utility-first**: Rapid UI development with utility classes
- **Responsive**: Mobile-first responsive design
- **Custom Theme**: Custom color palette for brand consistency
- **Component Classes**: Reusable component styles

### **Color Scheme**
```css
Primary Green: #16a34a (hover: #15803d)
Success: #22c55e
Error: #ef4444
Warning: #f59e0b
Neutral Grays: #f9fafb to #111827
```

### **Responsive Breakpoints**
- **sm**: 640px+ (mobile landscape, small tablets)
- **md**: 768px+ (tablets)
- **lg**: 1024px+ (laptops, small desktops)
- **xl**: 1280px+ (large desktops)

## 🔧 Configuration

### **Environment Variables**
```bash
REACT_APP_API_URL=http://localhost:8080/api  # Backend API URL
NODE_ENV=development                          # Environment
```

### **Axios Configuration**
- Base URL configuration
- Request/response interceptors
- Error handling middleware
- Timeout settings (10 seconds)

### **Proxy Configuration**
Development proxy in `package.json`:
```json
"proxy": "http://localhost:8080"
```

## 📱 Mobile Experience

### **Mobile-First Design**
- Touch-friendly interface
- Optimized button sizes
- Swipe-friendly product cards
- Mobile navigation menu

### **Performance Optimizations**
- Lazy loading for images
- Optimized bundle size
- Efficient re-renders with React hooks
- Cached API responses

## 🧪 Development Notes

### **State Management**
- **Cart Context**: Centralized cart state using React Context API
- **Local State**: Component-level state for UI interactions
- **API State**: Loading and error states for API calls

### **Code Organization**
- **Functional Components**: Modern React with hooks
- **Custom Hooks**: Reusable logic extraction
- **Error Boundaries**: Graceful error handling
- **PropTypes**: Type checking for components

### **Best Practices**
- **Accessibility**: ARIA labels, keyboard navigation
- **SEO Ready**: Semantic HTML structure
- **Performance**: Optimized images and lazy loading
- **Maintainable**: Clean, documented code structure

## 🚀 Deployment

### **Production Build**
```bash
npm run build
```

### **Deployment Options**
- **Netlify**: Drag and drop `build` folder
- **Vercel**: Connect GitHub repository
- **AWS S3**: Static website hosting
- **Nginx**: Serve static files

### **Environment Setup**
Update environment variables for production:
```bash
REACT_APP_API_URL=https://your-api-domain.com/api
NODE_ENV=production
```

## 🔮 Future Enhancements

### **Planned Features**
- [ ] User authentication and login
- [ ] User profiles and order history
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced filters (price range, ratings)
- [ ] Product image gallery
- [ ] Checkout process integration
- [ ] Payment gateway integration
- [ ] Push notifications
- [ ] Progressive Web App (PWA) features

### **Technical Improvements**
- [ ] Redux for complex state management
- [ ] React Query for server state
- [ ] Image optimization and CDN
- [ ] Advanced caching strategies
- [ ] Performance monitoring
- [ ] A/B testing framework
- [ ] Internationalization (i18n)
- [ ] Dark mode support

## 👥 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ using React, Tailwind CSS, and modern web technologies.** 