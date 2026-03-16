function Orders({ cart, orders, updateQuantity, removeItem, placeOrder }) {
  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h1>Your cart & orders</h1>
          <p>Manage your cart and track every purchase in one place.</p>
        </div>
      </div>

      <section className="section cart">
        <div className="section-head">
          <h2>Your cart</h2>
          <p>Synced across devices with JWT-protected sessions.</p>
        </div>
        <div className="cart-grid">
          <div className="cart-items">
            {cart.items.length === 0 ? (
              <p className="empty">Your cart is waiting for your first pick.</p>
            ) : (
              cart.items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <h3>{item.product.name}</h3>
                    <p>PKR {Number(item.product.price).toFixed(0)}</p>
                  </div>
                  <div className="cart-controls">
                    <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    <button className="link" onClick={() => removeItem(item.id)}>Remove</button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="cart-summary">
            <h3>Order total</h3>
            <p className="metric">PKR {Number(cart.total).toFixed(0)}</p>
            <button className="btn primary" onClick={placeOrder}>
              Place order
            </button>
            <p className="helper">Orders are created from your active cart.</p>
          </div>
        </div>
      </section>

      <section className="section orders">
        <div className="section-head">
          <h2>Order history</h2>
          <p>Track every purchase and fulfillment status.</p>
        </div>
        <div className="order-grid">
          {orders.length === 0 ? (
            <p className="empty">No orders yet. Place one to see it here.</p>
          ) : (
            orders.map((order) => (
              <article className="order-card" key={order.id}>
                <div>
                  <h3>Order #{order.id}</h3>
                  <p>Status: {order.status}</p>
                </div>
                <span className="price">PKR {Number(order.total).toFixed(0)}</span>
              </article>
            ))
          )}
        </div>
      </section>
    </section>
  )
}

export default Orders
