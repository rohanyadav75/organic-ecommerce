import React, { useEffect, useState } from 'react'
import Home from './pages/Home';
import About from './pages/About';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Shop from './pages/Shop';
import Header from './component/layouts/Header';
import Footer from './component/layouts/Footer';
import Contact from './pages/Contact';
import Productdetail from './pages/Productdetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Layout from './admin/layout/Layout';

const AppContent = () => {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (product) => {
    setWishlist((currentWishlist) => {
      const exists = currentWishlist.some((item) => item.id === product.id);

      if (exists) {
        return currentWishlist.filter((item) => item.id !== product.id);
      }

      return [...currentWishlist, product];
    });
  };

  return (
    <div>
      {!isAdminPage && (
        <Header wishlistCount={wishlist.length} wishlist={wishlist} toggleWishlist={toggleWishlist} />
      )}
      {!isAdminPage && <div className="page-spacer" />}
      <Routes>
        <Route path='/' element={<Home wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
        <Route path='/about' element={<About />} />
        <Route path='/shop' element={<Shop wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
        <Route path='/wishlist' element={<Wishlist wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/admin/*' element={<Layout />} />
        <Route path='/product/:id' element={<Productdetail wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
        {/* <Route path='/product/:slug' element={<Productdetail />} /> */}
      </Routes>
      {!isAdminPage && <Footer />}
    </div>
  )
}

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
