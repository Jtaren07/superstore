import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Homepage from './components/Homepage';
import NewProducts from './components/NewProducts';
import Login from './components/Login';
import Cart from './components/Cart';
import Breakfast from './components/Breakfast';

function App() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/newproducts" element={<NewProducts />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/breakfast" element={<Breakfast />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;