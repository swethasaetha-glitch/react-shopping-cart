import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, totalPrice, customer } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [upiId, setUpiId] = useState("");

  if (!cart || cart.length === 0 || !customer) {
    return <p>No order found. Go back and add items to checkout.</p>;
  }

  const handlePayment = (e) => {
    e.preventDefault();
    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }
    if (paymentMethod === "card" && cardNumber.length !== 16) {
      alert("Enter a valid 16-digit card number.");
      return;
    }
    if (paymentMethod === "upi" && !upiId) {
      alert("Enter a valid UPI ID.");
      return;
    }

    alert(`Payment of ₹${totalPrice} successful! Thank you, ${customer.name}`);
    navigate("/"); // Redirect to home or order confirmation
  };

  return (
    <div className="payment-container">
      <h2>Payment</h2>

      <div className="order-summary">
        <h3>Order Summary</h3>
        {cart.map((item, index) => (
          <div key={index} className="payment-product">
            <p>{item.name} - ₹{item.price}</p>
          </div>
        ))}
        <h3>Total: ₹{totalPrice}</h3>
      </div>

      <div className="payment-form">
        <h3>Payment Details</h3>
        <form onSubmit={handlePayment}>
          <label>
            <input
              type="radio"
              name="method"
              value="card"
              checked={paymentMethod === "card"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Credit/Debit Card
          </label>
          <label>
            <input
              type="radio"
              name="method"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI
          </label>
          <label>
            <input
              type="radio"
              name="method"
              value="netbanking"
              checked={paymentMethod === "netbanking"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Net Banking
          </label>

          {paymentMethod === "card" && (
            <input
              type="text"
              placeholder="Card Number (16 digits)"
              maxLength="16"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
            />
          )}

          {paymentMethod === "upi" && (
            <input
              type="text"
              placeholder="UPI ID"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          )}

          <button type="submit">Pay ₹{totalPrice}</button>
        </form>
      </div>
    </div>
  );
};

export default Payment;
