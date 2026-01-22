# ShopHub - E-Commerce Shopping Cart Application

A professional, production-ready e-commerce shopping cart application built with React, demonstrating advanced useState patterns and state management.

## 🚀 Features

### Core Functionality
- **Product Catalog**: Browse products with categories and search functionality
- **Shopping Cart**: Add, remove, and update product quantities
- **Real-time Inventory**: Stock management with live updates
- **Order Management**: Complete checkout process with order history
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### useState Demonstrations

#### 1. **Array State Management**
- Product inventory stored as array of objects
- Shopping cart as dynamic array
- Order history tracking

#### 2. **Multiple useState Hooks**
- `products` - Product inventory state
- `cart` - Shopping cart state
- `selectedCategory` - Filter state
- `searchQuery` - Search state
- `isCartOpen` - UI toggle state
- `notification` - Notification state
- `orderHistory` - Order tracking state

#### 3. **Complex State Updates**
- Adding items to cart with quantity management
- Updating cart quantities with stock validation
- Removing items from arrays
- Filtering and searching products
- Real-time stock updates after checkout

#### 4. **State Interactions**
- Multiple states working together
- Conditional rendering based on state
- State-dependent calculations (totals, counts)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm run dev
```

3. **Open in Browser**
Navigate to `http://localhost:5173` (or the URL shown in terminal)

## 🎯 Key useState Concepts Demonstrated

### Basic useState
```jsx
const [products, setProducts] = useState([...])
const [cart, setCart] = useState([])
```

### Updating Array State
```jsx
// Adding to array
setCart([...cart, newItem])

// Removing from array
setCart(cart.filter(item => item.id !== productId))

// Updating array item
setCart(cart.map(item => 
  item.id === id ? { ...item, quantity: newQty } : item
))
```

### Multiple States
```jsx
const [selectedCategory, setSelectedCategory] = useState('All')
const [searchQuery, setSearchQuery] = useState('')
const [isCartOpen, setIsCartOpen] = useState(false)
```

### State Calculations
```jsx
const cartTotal = cart.reduce((sum, item) => 
  sum + (item.price * item.quantity), 0
)
```

## 🏗️ Project Structure

```
Task-4/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Component styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── README.md           # Documentation
```

## 💡 Usage Examples

### Adding Products to Cart
Click "Add to Cart" button on any product card. The cart updates instantly with notifications.

### Managing Cart
- Increase/Decrease quantity using +/- buttons
- Remove items using delete button
- View cart total and item count
- Clear entire cart

### Filtering Products
- Select category from sidebar
- Use search bar to find specific products
- View store statistics

### Checkout Process
1. Add products to cart
2. Review cart items
3. Click "Checkout"
4. Order is processed and added to history
5. Product stock updates automatically

## 🎨 Features Highlights

- **Modern UI/UX**: Beautiful gradient designs with smooth animations
- **Real-time Updates**: Instant feedback on all actions
- **Stock Validation**: Prevents adding out-of-stock items
- **Order Tracking**: Complete order history with details
- **Responsive Layout**: Adapts to all screen sizes
- **Professional Design**: Production-ready interface

## 🔧 Technologies Used

- **React 18**: Latest React features
- **useState Hook**: State management
- **Vite**: Fast build tool and dev server
- **CSS3**: Modern styling with gradients and animations
- **ES6+**: Modern JavaScript features

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Opera (Latest)
- ✅ Mobile Browsers

## 🎓 Learning Points

This project demonstrates:

1. **State Management**: Multiple useState hooks in one component
2. **Array Operations**: Adding, removing, updating items in arrays
3. **Object Updates**: Modifying nested object properties
4. **Conditional Rendering**: Showing/hiding UI based on state
5. **State Calculations**: Derived values from state
6. **Event Handling**: User interactions updating state
7. **Real-world Patterns**: Practical e-commerce patterns

## 🚀 Production Build

To create a production build:

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 📝 Notes

- All state updates use immutable patterns
- Stock validation prevents overselling
- Cart persists during session
- Order history shows last 5 orders
- Responsive design for mobile devices

## 🤝 Contributing

This is a learning project demonstrating React useState patterns. Feel free to extend it with:
- User authentication
- Backend integration
- Payment processing
- Product reviews
- Wishlist functionality

---

Built with ❤️ using React and useState
