import React from "react";
import { useNavigate } from "react-router-dom";
import "./CartPage.css";

function CartPage({ cart }) {
  const navigate = useNavigate();

  // Calculate total price
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // Handle Buy Now -> go to Checkout
  const handleBuyNow = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/checkout", { state: { cart, totalPrice } });
  };

  return (
    <div className="cart-container">
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty!</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.img} alt={item.name} />
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <button
                  className="remove-btn"
                  onClick={() => alert(`Removed ${item.name}`)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h2 className="total-price">
            Total: <span>₹{totalPrice}</span>
          </h2>

          {cart.length > 0 && (
            <div className="buy-now-btn">
              <button onClick={handleBuyNow}>Buy Now</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default CartPage;
