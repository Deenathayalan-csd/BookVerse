import { useState, useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import Home from './Pages/Home';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Books from './Pages/Books';
import Cart from './Pages/Cart';
import MyOrders from './Pages/MyOrders';
import AdminDashboard from './Pages/AdminDashboard';

import './App.css';

function App() {

  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem('user') || 'null')
  );

  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem('cart') || '[]')
  );

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(book) {

  if (!user) {
    alert("Please login to continue shopping");
    navigate("/login");
    return false;
  }

  setCart(previousCart => {
    const existing = previousCart.find(
      item => item._id === book._id
    );

    if (existing) {
      return previousCart.map(item =>
        item._id === book._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...previousCart, { ...book, quantity: 1 }];
  });

  return true;
}
  return (
    <BrowserRouter>

      <div className="app-layout">

        <Navbar
          user={user}
          setUser={setUser}
          cart={cart}
        />

        <main>

          <Routes>

            <Route
              path="/"
              element={<Home addToCart={addToCart} />}
            />

            <Route
              path="/login"
              element={<Login setUser={setUser} />}
            />

            <Route
              path="/signup"
              element={<Signup />}
            />

            <Route
              path="/books"
              element={<Books addToCart={addToCart} />}
            />

            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  setCart={setCart}
                  user={user}
                />
              }
            />

            <Route
              path="/orders"
              element={
                user
                  ? <MyOrders />
                  : <Navigate to="/login" />
              }
            />

            <Route
              path="/admin"
              element={
                user?.role === 'admin'
                  ? <AdminDashboard />
                  : <Navigate to="/login" />
              }
            />

            <Route
              path="*"
              element={<Navigate to="/" />}
            />

          </Routes>

        </main>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;