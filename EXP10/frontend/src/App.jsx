import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        if (isLogin) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('username', data.username);
          navigate('/');
        } else {
          alert('Registration successful! Please login.');
          setIsLogin(true);
          setPassword('');
        }
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Network error');
    }
  };

  return (
    <div className="auth-card">
      <h1>{isLogin ? 'Welcome Back 👋' : 'Create Account ✨'}</h1>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Username" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit" style={{ width: '100%' }}>
          {isLogin ? 'Login' : 'Register'}
        </button>
      </form>
      <p style={{ marginTop: '20px', fontSize: '0.9rem', color: 'gray' }}>
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <span 
          style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 'bold' }} 
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? 'Register here' : 'Login here'}
        </span>
      </p>
    </div>
  );
}

function Store() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();
  const username = localStorage.getItem('username');
  const token = localStorage.getItem('token');

  const fetchCart = async () => {
    const res = await fetch('/api/cart', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.status === 401) {
      localStorage.clear();
      navigate('/auth');
      return;
    }
    const data = await res.json();
    setCart(data);
  };

  useEffect(() => {
    fetch('/api/products').then(res => res.json()).then(setProducts);
    fetchCart();
  }, []);

  const addToCart = async (name, price) => {
    await fetch('/api/cart', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify({ productName: name, price })
    });
    fetchCart();
  };

  const checkout = async () => {
    if (cart.length === 0) return alert('Cart is empty!');
    await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    alert('Checkout successful! Thanks for shopping.');
    fetchCart();
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/auth');
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="container">
      <header>
        <h1>🛍️ Storefront</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Hello, {username}</span>
          <button 
            onClick={handleLogout} 
            style={{ background: 'transparent', border: '2px solid var(--primary)', color: 'var(--primary)' }}
          >
            Logout
          </button>
        </div>
      </header>

      <div className="grid-layout">
        <div className="products-grid">
          {products.map(p => (
            <div key={p._id} className="card">
              <div className="emoji-img">{p.image}</div>
              <h3>{p.name}</h3>
              <p className="price">${p.price}</p>
              <button style={{ width: '100%' }} onClick={() => addToCart(p.name, p.price)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        <div className="cart-panel">
          <h2 style={{ marginBottom: '20px' }}>🛒 Your Cart</h2>
          {cart.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'gray' }}>Cart is empty.</p>
          ) : (
            cart.map((item, idx) => (
              <div key={idx} className="cart-item">
                <div>
                  <div style={{ fontWeight: 'bold' }}>{item.productName}</div>
                  <div style={{ color: 'gray', fontSize: '0.9rem' }}>${item.price} x {item.quantity}</div>
                </div>
                <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>
                  ${item.price * item.quantity}
                </div>
              </div>
            ))
          )}
          <h2 style={{ textAlign: 'right', margin: '20px 0', color: 'var(--primary)' }}>
            Total: ${total}
          </h2>
          <button style={{ width: '100%', padding: '15px' }} onClick={checkout}>
            Secure Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/auth" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route 
          path="/" 
          element={
            <PrivateRoute>
              <Store />
            </PrivateRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
