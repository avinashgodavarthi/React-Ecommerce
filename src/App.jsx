import React, { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState([])
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])

  async function fetchData() {
    const result = await fetch("https://fakestoreapi.com/products")
    const myres = await result.json()
    setData(myres)
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Add item to cart (prevent duplicates)
  function addtoCart(myItem) {
    const existingItem = cart.find(cartItem => cartItem.id === myItem.id)
    if (existingItem) {
      alert("Item already in the cart!")
    } else {
      setCart([...cart, { ...myItem }])
    }
  }

  // Buy Now function (with quantity management)
  function buynow(myItem) {
    const existingItem = orders.find(orderItem => orderItem.id === myItem.id)
    if (existingItem) {
      const updatedOrders = orders.map(orderItem =>
        orderItem.id === myItem.id
          ? { ...orderItem, quantity: orderItem.quantity + 1 }
          : orderItem
      )
      setOrders(updatedOrders)
    } else {
      setOrders([...orders, { ...myItem, quantity: 1 }])
    }
  }

  // Remove from cart
  function removeCart(myItem) {
    const newCart = cart.filter(item => item.id !== myItem.id)
    setCart(newCart)
  }

  // Orders quantity controls
  function increaseOrderQty(item) {
    const updatedOrders = orders.map(orderItem =>
      orderItem.id === item.id
        ? { ...orderItem, quantity: orderItem.quantity + 1 }
        : orderItem
    )
    setOrders(updatedOrders)
  }

  function decreaseOrderQty(item) {
    const updatedOrders = orders
      .map(orderItem =>
        orderItem.id === item.id
          ? { ...orderItem, quantity: orderItem.quantity - 1 }
          : orderItem
      )
      .filter(orderItem => orderItem.quantity > 0)
    setOrders(updatedOrders)
  }

  const totalOrders = orders.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <div className="app-container">
      {/* Header */}
      <header className="page-header">
        <h1>🛒 E-STORE</h1>
      </header>

      <div className="main-content">
        {/* Products Section */}
        <div className="products-section">
          <h2 className="section-title">Products </h2>
          <div className="products">
            {data.map((item) => (
              <div className="product-card" key={item.id}>
                <h3 className="product-name">{item.title}</h3>
                <h3 className="product-price">${item.price}</h3>
                <img src={item.image} alt={item.title} />
                <div className="button-group">
                  <button className="add-btn" onClick={() => addtoCart(item)}>
                    Add To Cart
                  </button>
                  <button className="buy-btn" onClick={() => buynow(item)}>
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Section */}
        <div className="cart-container">
          <h2 className="section-title">Cart ({cart.length})</h2>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <h4 style={{ fontSize: 'small' }}>{item.title}</h4>
                <h3 style={{ color: 'red' }}>$ {item.price}</h3>
                <button className="remove-btn" onClick={() => removeCart(item)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Orders Section */}
        <div className="orders-section">
          <h2 className="section-title">Orders ({orders.length})</h2>
          <div className="orders-list">
            {orders.map((item) => (
              <div className="order-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <h4>{item.title}</h4>
                <h4>{item.price}</h4>
                <div className="quantity-controls">
                  <button className="qty-btn" onClick={() => decreaseOrderQty(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => increaseOrderQty(item)}>+</button>
                </div>
                <h4>Total: ${(item.price * item.quantity).toFixed(2)}</h4>
              </div>
            ))}
          </div>
          {orders.length > 0 && (
            <div className="orders-total">
              <h2>Total Order Value: ${totalOrders.toFixed(2)}</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
