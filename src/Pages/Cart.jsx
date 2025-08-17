import React, { useContext } from 'react';
import { CartContext } from '../Context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item, index) => (
            <div key={`${item.id}-${index}`} className="cart-item">
              <span>{item.name}</span>
              <span>Rs.{item.price}</span>
              <button>Checkout</button>
            </div>
            
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;