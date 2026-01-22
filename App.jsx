import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // Theme State - Boolean for dark/light mode
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Initialize theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  // Product Inventory State - Array of objects with more realistic data
  const [products, setProducts] = useState([
    { 
      id: 1, 
      name: 'Sony WH-1000XM5 Wireless Headphones', 
      price: 29999, 
      originalPrice: 34999,
      stock: 15, 
      category: 'Electronics',
      rating: 4.8,
      reviews: 1247,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      description: 'Premium noise-cancelling headphones'
    },
    { 
      id: 2, 
      name: 'Apple Watch Series 9', 
      price: 45999, 
      originalPrice: 49999,
      stock: 8, 
      category: 'Electronics',
      rating: 4.9,
      reviews: 892,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      description: 'Latest smartwatch with health tracking'
    },
    { 
      id: 3, 
      name: 'Premium Leather Laptop Backpack', 
      price: 3499, 
      originalPrice: 4499,
      stock: 25, 
      category: 'Accessories',
      rating: 4.6,
      reviews: 523,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
      description: 'Waterproof laptop bag with USB charging'
    },
    { 
      id: 4, 
      name: 'Fast Charging USB-C Cable (2m)', 
      price: 599, 
      originalPrice: 899,
      stock: 50, 
      category: 'Accessories',
      rating: 4.5,
      reviews: 1234,
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop',
      description: 'High-speed data transfer cable'
    },
    { 
      id: 5, 
      name: 'Logitech MX Master 3S Mouse', 
      price: 8999, 
      originalPrice: 10999,
      stock: 20, 
      category: 'Electronics',
      rating: 4.7,
      reviews: 678,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
      description: 'Ergonomic wireless mouse for professionals'
    },
    { 
      id: 6, 
      name: 'LED Desk Lamp with Wireless Charging', 
      price: 2499, 
      originalPrice: 2999,
      stock: 12, 
      category: 'Furniture',
      rating: 4.4,
      reviews: 345,
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed65785b93?w=500&h=500&fit=crop',
      description: 'Adjustable brightness with phone charger'
    },
    { 
      id: 7, 
      name: 'Mechanical Gaming Keyboard RGB', 
      price: 5999, 
      originalPrice: 7999,
      stock: 18, 
      category: 'Electronics',
      rating: 4.6,
      reviews: 456,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop',
      description: 'RGB backlit mechanical switches'
    },
    { 
      id: 8, 
      name: '4K Webcam with Microphone', 
      price: 12999, 
      originalPrice: 15999,
      stock: 10, 
      category: 'Electronics',
      rating: 4.8,
      reviews: 789,
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop',
      description: 'Ultra HD video quality for streaming'
    }
  ])

  // Shopping Cart State - Array
  const [cart, setCart] = useState([])

  // UI States - Multiple useState hooks
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [notification, setNotification] = useState('')
  const [orderHistory, setOrderHistory] = useState([])
  const [viewMode, setViewMode] = useState('grid') // grid or list view

  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const discountAmount = cart.reduce((sum, item) => {
    const discount = (item.originalPrice - item.price) * item.quantity
    return sum + discount
  }, 0)

  // Filter products based on category and search
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Get unique categories
  const categories = ['All', ...new Set(products.map(p => p.category))]

  // Toggle theme
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.setAttribute('data-theme', !isDarkMode ? 'dark' : 'light')
  }

  // Add to cart function
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setCart(cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ))
        showNotification(`${product.name} quantity increased!`)
      } else {
        showNotification('Stock limit reached!')
      }
    } else {
      if (product.stock > 0) {
        setCart([...cart, { ...product, quantity: 1 }])
        showNotification(`${product.name} added to cart!`)
      } else {
        showNotification('Product out of stock!')
      }
    }
  }

  // Remove from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
    showNotification('Item removed from cart')
  }

  // Update cart quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
      return
    }

    const product = products.find(p => p.id === productId)
    const cartItem = cart.find(item => item.id === productId)

    if (newQuantity <= product.stock) {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ))
    } else {
      showNotification(`Only ${product.stock} items available in stock!`)
    }
  }

  // Checkout function
  const handleCheckout = () => {
    if (cart.length === 0) {
      showNotification('Cart is empty!')
      return
    }

    const order = {
      id: Date.now(),
      items: [...cart],
      total: cartTotal,
      discount: discountAmount,
      date: new Date().toLocaleString(),
      status: 'Completed'
    }

    setOrderHistory([order, ...orderHistory])
    setProducts(products.map(product => {
      const cartItem = cart.find(item => item.id === product.id)
      if (cartItem) {
        return { ...product, stock: product.stock - cartItem.quantity }
      }
      return product
    }))

    setCart([])
    setIsCartOpen(false)
    showNotification(`Order placed successfully! Total: ₹${cartTotal.toLocaleString()}`)
  }

  // Show notification
  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(''), 3000)
  }

  // Clear cart
  const clearCart = () => {
    setCart([])
    showNotification('Cart cleared!')
  }

  // Calculate discount percentage
  const getDiscountPercent = (price, originalPrice) => {
    return Math.round(((originalPrice - price) / originalPrice) * 100)
  }

  return (
    <div className={`app ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="logo">🛍️ TechMart</h1>
            <span className="tagline">Premium Tech Products</span>
          </div>
          <div className="header-actions">
            <button 
              className="view-toggle"
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              title="Toggle view"
            >
              {viewMode === 'grid' ? '☰' : '⊞'}
            </button>
            <button 
              className="theme-toggle"
              onClick={toggleTheme}
              title="Toggle theme"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button 
              className="cart-button"
              onClick={() => setIsCartOpen(!isCartOpen)}
            >
              <span className="cart-icon">🛒</span>
              <span className="cart-text">Cart</span>
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}

      <div className="main-container">
        {/* Sidebar Filters */}
        <aside className="sidebar">
          <div className="filter-section">
            <h3>Categories</h3>
            <div className="category-list">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Search Products</h3>
            <div className="search-wrapper">
              <input
                type="text"
                className="search-input"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          <div className="stats-box">
            <h3>Store Stats</h3>
            <div className="stat-item">
              <span>Products:</span>
              <strong>{products.length}</strong>
            </div>
            <div className="stat-item">
              <span>In Stock:</span>
              <strong>{products.filter(p => p.stock > 0).length}</strong>
            </div>
            <div className="stat-item">
              <span>Cart Items:</span>
              <strong>{cartItemCount}</strong>
            </div>
            <div className="stat-item">
              <span>Total Value:</span>
              <strong>₹{cartTotal.toLocaleString()}</strong>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="content">
          <div className="content-header">
            <h2>
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
              <span className="product-count">({filteredProducts.length})</span>
            </h2>
          </div>

          <div className={`products-${viewMode}`}>
            {filteredProducts.map(product => {
              const discount = getDiscountPercent(product.price, product.originalPrice)
              return (
                <div key={product.id} className="product-card">
                  {discount > 0 && (
                    <div className="discount-badge">-{discount}%</div>
                  )}
                  <div className="product-image">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-img"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/500x500?text=Product+Image'
                      }}
                    />
                  </div>
                  <div className="product-info">
                    <div className="product-category">{product.category}</div>
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-rating">
                      <span className="stars">{'⭐'.repeat(Math.floor(product.rating))}</span>
                      <span className="rating-value">{product.rating}</span>
                      <span className="reviews">({product.reviews})</span>
                    </div>
                    <div className="product-pricing">
                      <span className="current-price">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice > product.price && (
                        <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <div className="product-stock">
                      <span className={product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-stock'}>
                        {product.stock > 10 ? '✓ In Stock' : product.stock > 0 ? `⚠ Only ${product.stock} left` : '✗ Out of Stock'}
                      </span>
                    </div>
                  </div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                  >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              )
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <p>No products found matching your criteria.</p>
              <button 
                className="clear-filters-btn"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>

        {/* Shopping Cart Sidebar */}
        {isCartOpen && (
          <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
            <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
              <div className="cart-header">
                <h2>Shopping Cart</h2>
                <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
              </div>

              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-cart-icon">🛒</div>
                  <p>Your cart is empty</p>
                  <p className="empty-cart-sub">Add some products to get started!</p>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(item => {
                      const itemDiscount = getDiscountPercent(item.price, item.originalPrice)
                      return (
                        <div key={item.id} className="cart-item">
                          <div className="cart-item-image">
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="cart-img"
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/100x100?text=Product'
                              }}
                            />
                          </div>
                          <div className="cart-item-info">
                            <h4>{item.name}</h4>
                            <div className="cart-item-pricing">
                              <span className="cart-item-price">₹{item.price.toLocaleString()}</span>
                              {item.originalPrice > item.price && (
                                <span className="cart-item-original">₹{item.originalPrice.toLocaleString()}</span>
                              )}
                            </div>
                          </div>
                          <div className="cart-item-controls">
                            <button
                              className="qty-btn"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              −
                            </button>
                            <span className="qty-value">{item.quantity}</span>
                            <button
                              className="qty-btn"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </button>
                            <button
                              className="remove-btn"
                              onClick={() => removeFromCart(item.id)}
                              title="Remove item"
                            >
                              🗑️
                            </button>
                          </div>
                          <div className="cart-item-total">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="cart-footer">
                    <div className="cart-summary">
                      <div className="summary-row">
                        <span>Subtotal:</span>
                        <span>₹{cartTotal.toLocaleString()}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="summary-row discount-row">
                          <span>Discount:</span>
                          <span className="discount-amount">-₹{discountAmount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="summary-row">
                        <span>Items:</span>
                        <span>{cartItemCount}</span>
                      </div>
                      <div className="summary-row total-row">
                        <span>Total:</span>
                        <span>₹{cartTotal.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="cart-actions">
                      <button className="clear-cart-btn" onClick={clearCart}>
                        Clear Cart
                      </button>
                      <button className="checkout-btn" onClick={handleCheckout}>
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Order History Section */}
        {orderHistory.length > 0 && (
          <section className="order-history-section">
            <h2>Recent Orders</h2>
            <div className="order-list">
              {orderHistory.slice(0, 5).map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-id">Order #{order.id}</span>
                    <span className="order-date">{order.date}</span>
                  </div>
                  <div className="order-items">
                    {order.items.map(item => (
                      <div key={item.id} className="order-item">
                        <span>
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="order-item-img"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/30x30?text=Product'
                            }}
                          />
                          {item.name} × {item.quantity}
                        </span>
                        <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="order-total">
                    <div>
                      {order.discount > 0 && (
                        <div className="order-discount">Saved: ₹{order.discount.toLocaleString()}</div>
                      )}
                      <strong>Total: ₹{order.total.toLocaleString()}</strong>
                    </div>
                    <span className="order-status">{order.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default App
