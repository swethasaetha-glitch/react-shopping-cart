// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";

function App() {
  // Cart state
  const [cart, setCart] = useState([]);

  // Product list
  const products = [
    { id: 1, name: "Smart Watch", price: 2999, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format" },
    { id: 2, name: "Headphones", price: 1499, img: "https://th.bing.com/th/id/OIP.p6Xp-0DGGyg3-JOMYj1VLAHaHa?w=176&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
    { id: 3, name: "Running Shoes", price: 3299, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format" },
    { id: 4, name: "Backpack", price: 1999, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format" },
    { id: 5, name: "Bluetooth Speaker", price: 2199, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format" },
    { id: 6, name: "Sunglasses", price: 999, img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format" },
    { id: 7, name: "Wireless Mouse", price: 799, img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&auto=format" },
    { id: 8, name: "Laptop", price: 30299, img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format" }
  ];

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home cart={cart} setCart={setCart} products={products} />} />
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} />} />
        <Route path="/payment" element={<Payment cart={cart} />} />
      </Routes>
    </Router>
  );
}

export default App;
