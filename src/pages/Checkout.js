import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, totalPrice } = location.state || [];
  const [customer, setCustomer] = useState({ name: "", email: "", address: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customer.name || !customer.email || !customer.address) {
      alert("Please fill all fields!");
      return;
    }

    // Navigate to Payment.js and pass all necessary data
    navigate("/payment", { state: { cart, totalPrice, customer } });
  };

  if (!cart || cart.length === 0) {
    return <p>No products selected. Go back and add items to cart.</p>;
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="checkout-products">
        {cart.map((item, index) => (
          <div key={index} className="checkout-product">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>
          </div>
        ))}
      </div>

      <h3>Total: ₹{totalPrice}</h3>

      <div className="checkout-form">
        <h3>Customer Details</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" value={customer.name} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={customer.email} onChange={handleChange} />
          <textarea name="address" placeholder="Shipping Address" value={customer.address} onChange={handleChange} />
          <button type="submit">Place Order</button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
