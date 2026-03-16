import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Account from './pages/Account.jsx'
import Category from './pages/Category.jsx'
import Cities from './pages/Cities.jsx'
import Home from './pages/Home.jsx'
import Orders from './pages/Orders.jsx'
import Shop from './pages/Shop.jsx'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

const fallbackCategories = [
  {
    id: 1,
    slug: 'festive-pret',
    name: 'Festive Pret',
    items: '128 pieces',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    slug: 'bridal-luxe',
    name: 'Bridal Luxe',
    items: '92 pieces',
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    slug: 'menswear-classic',
    name: 'Menswear Classic',
    items: '64 pieces',
    image:
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=900&q=80',
  },
]

const fallbackProducts = [
  {
    id: 1,
    name: 'Zari Kurta Set',
    price: '12800',
    description: 'Festive embroidery with tonal trousers',
    image_url:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    category: { id: 1, slug: 'festive-pret', name: 'Festive Pret' },
  },
  {
    id: 2,
    name: 'Lehenga Dupatta Edit',
    price: '86000',
    description: 'Handworked bridal shimmer',
    image_url:
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80',
    category: { id: 2, slug: 'bridal-luxe', name: 'Bridal Luxe' },
  },
  {
    id: 3,
    name: 'Ajrak Waistcoat',
    price: '5400',
    description: 'Heritage motifs with modern tailoring',
    image_url:
      'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=900&q=80',
    category: { id: 3, slug: 'menswear-classic', name: 'Menswear Classic' },
  },
  {
    id: 4,
    name: 'Peshawari Chappal',
    price: '14200',
    description: 'Handcrafted leather classic',
    image_url:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
    category: { id: 3, slug: 'menswear-classic', name: 'Menswear Classic' },
  },
]

const apiFetch = async (path, options = {}, token) => {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })

  if (!response.ok) {
    const message = await response.json().catch(() => ({ detail: 'Request failed.' }))
    throw new Error(message.detail || 'Request failed.')
  }

  return response.json()
}

function App() {
  const [categories, setCategories] = useState(fallbackCategories)
  const [products, setProducts] = useState(fallbackProducts)
  const [cart, setCart] = useState({ items: [], total: 0 })
  const [orders, setOrders] = useState([])
  const [token, setToken] = useState(() => localStorage.getItem('ebazar_token') || '')
  const [status, setStatus] = useState('')
  const [registerForm, setRegisterForm] = useState({ username: '', email: '', password: '' })
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })

  const cartCount = useMemo(
    () => cart.items.reduce((total, item) => total + item.quantity, 0),
    [cart.items],
  )

  useEffect(() => {
    const loadCatalog = async () => {
      try {
        const [categoryData, productData] = await Promise.all([
          apiFetch('/categories/'),
          apiFetch('/products/'),
        ])
        setCategories(
          categoryData.map((item) => ({
            id: item.id,
            slug: item.slug,
            name: item.name,
            items: `${item.products_count || 'New'} pieces`,
            image: item.image_url || fallbackCategories[0]?.image,
          })),
        )
        setProducts(productData)
      } catch (error) {
        setStatus('Catalog loaded from showcase data.')
      }
    }

    loadCatalog()
  }, [])


  useEffect(() => {
    if (!token) {
      return
    }

    const loadPrivate = async () => {
      try {
        const [cartData, orderData] = await Promise.all([
          apiFetch('/cart/', {}, token),
          apiFetch('/orders/', {}, token),
        ])
        setCart(cartData)
        setOrders(orderData)
      } catch (error) {
        setStatus(error.message)
      }
    }

    loadPrivate()
  }, [token])

  const handleRegisterChange = (field) => (event) => {
    setRegisterForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleLoginChange = (field) => (event) => {
    setLoginForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleRegister = async () => {
    try {
      await apiFetch('/auth/register/', {
        method: 'POST',
        body: JSON.stringify(registerForm),
      })
      setStatus('Account created. Log in to continue.')
      setRegisterForm({ username: '', email: '', password: '' })
    } catch (error) {
      setStatus(error.message)
    }
  }

  const handleLogin = async () => {
    try {
      const data = await apiFetch('/auth/token/', {
        method: 'POST',
        body: JSON.stringify(loginForm),
      })
      localStorage.setItem('ebazar_token', data.access)
      setToken(data.access)
      setStatus('Welcome back. Your cart is synced.')
      setLoginForm({ username: '', password: '' })
    } catch (error) {
      setStatus(error.message)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('ebazar_token')
    setToken('')
    setCart({ items: [], total: 0 })
    setOrders([])
    setStatus('Signed out.')
  }

  const addToCart = async (productId) => {
    if (!token) {
      setStatus('Please log in to add items to your cart.')
      return
    }

    try {
      await apiFetch(
        '/cart/items/',
        {
          method: 'POST',
          body: JSON.stringify({ product_id: productId, quantity: 1 }),
        },
        token,
      )
      const cartData = await apiFetch('/cart/', {}, token)
      setCart(cartData)
      setStatus('Item added to cart.')
    } catch (error) {
      setStatus(error.message)
    }
  }

  const updateQuantity = async (itemId, quantity) => {
    try {
      await apiFetch(
        `/cart/items/${itemId}/`,
        {
          method: 'PATCH',
          body: JSON.stringify({ quantity }),
        },
        token,
      )
      const cartData = await apiFetch('/cart/', {}, token)
      setCart(cartData)
    } catch (error) {
      setStatus(error.message)
    }
  }

  const removeItem = async (itemId) => {
    try {
      await apiFetch(
        `/cart/items/${itemId}/`,
        {
          method: 'DELETE',
        },
        token,
      )
      const cartData = await apiFetch('/cart/', {}, token)
      setCart(cartData)
    } catch (error) {
      setStatus(error.message)
    }
  }

  const placeOrder = async () => {
    if (!token) {
      setStatus('Please log in to place an order.')
      return
    }
    try {
      const order = await apiFetch('/orders/', { method: 'POST' }, token)
      setOrders((prev) => [order, ...prev])
      const cartData = await apiFetch('/cart/', {}, token)
      setCart(cartData)
      setStatus('Order placed. Track it below.')
    } catch (error) {
      setStatus(error.message)
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">eBazar</div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/cities">Cities</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/account">Account</Link>
        </nav>
        <div className="topbar-actions">
          {token ? (
            <button className="btn ghost" onClick={handleLogout}>
              Sign out
            </button>
          ) : (
            <Link className="btn ghost" to="/account">
              Sign in
            </Link>
          )}
          <button className="btn primary">
            Cart <span className="badge">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={<Home categories={categories} products={products} addToCart={addToCart} />}
          />
          <Route
            path="/shop"
            element={<Shop categories={categories} products={products} addToCart={addToCart} />}
          />
          <Route
            path="/category/:slug"
            element={<Category categories={categories} products={products} addToCart={addToCart} />}
          />
          <Route path="/cities" element={<Cities />} />
          <Route
            path="/orders"
            element={
              <Orders
                cart={cart}
                orders={orders}
                updateQuantity={updateQuantity}
                removeItem={removeItem}
                placeOrder={placeOrder}
              />
            }
          />
          <Route
            path="/account"
            element={
              <Account
                registerForm={registerForm}
                loginForm={loginForm}
                handleRegisterChange={handleRegisterChange}
                handleLoginChange={handleLoginChange}
                handleRegister={handleRegister}
                handleLogin={handleLogin}
                token={token}
              />
            }
          />
        </Routes>
      </main>

      {status && <div className="status">{status}</div>}

      <footer className="footer">
        <div>
          <h3>eBazar</h3>
          <p>Pakistani fashion commerce built with React, Django REST, and JWT security.</p>
        </div>
        <div className="footer-links">
          <Link to="/shop">Shop</Link>
          <Link to="/category/modest-essentials">Categories</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/account">Account</Link>
        </div>
      </footer>
    </div>
  )
}

export default App
