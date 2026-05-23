import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

function Cart() {
  const { items, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!items.length) return;
    if (!name.trim() || !email.trim()) {
      setMessage("Please enter your name and email.");
      return;
    }

    setSubmitting(true);
    setMessage("");
    try {
      await api.createOrder({
        customerName: name.trim(),
        customerEmail: email.trim(),
        deliveryAddress: address.trim(),
        notes: notes.trim(),
        items: items.map((i) => ({ menuItemId: i.id, quantity: i.quantity })),
      });
      clearCart();
      setMessage("Order placed successfully!");
      setTimeout(() => navigate("/orders"), 1500);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!items.length) {
    return (
      <div className="container py-5 text-center">
        <h1 className="mb-4">Your Cart</h1>
        <p className="text-muted mb-4">Your cart is empty.</p>
        <Link to="/menu" className="btn btn-warning btn-lg">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4 fw-bold">Shopping Cart</h1>
      <div className="row g-4">
        <div className="col-lg-7">
          {items.map((item) => (
            <div className="card shadow-sm border-0 mb-3" key={item.id}>
              <div className="card-body row align-items-center">
                {item.image && (
                  <div className="col-auto">
                    <img src={item.image} alt={item.name} className="cart-thumb rounded" />
                  </div>
                )}
                <div className="col">
                  <h5 className="mb-1">{item.name}</h5>
                  <p className="text-muted mb-0">{item.price} EGP each</p>
                </div>
                <div className="col-auto d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="fw-semibold">{item.quantity}</span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="col-auto text-end">
                  <strong>{item.price * item.quantity} EGP</strong>
                  <button
                    type="button"
                    className="btn btn-link text-danger d-block ms-auto"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="col-lg-5">
          <div className="card shadow border-0 p-4 sticky-checkout">
            <h4>Checkout</h4>
            <p className="fs-4 fw-bold text-primary mb-3">Total: {total} EGP</p>
            {message && (
              <div className={`alert ${message.includes("success") ? "alert-success" : "alert-danger"}`}>
                {message}
              </div>
            )}
            <form onSubmit={placeOrder}>
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                className="form-control mb-2"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <textarea
                className="form-control mb-3"
                placeholder="Order notes (optional)"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn-warning w-100 btn-lg"
                disabled={submitting}
              >
                {submitting ? "Placing Order…" : "Place Order"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
