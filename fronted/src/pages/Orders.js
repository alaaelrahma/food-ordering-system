import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

const statusBadge = {
  pending: "bg-warning text-dark",
  confirmed: "bg-info text-dark",
  preparing: "bg-primary",
  delivered: "bg-success",
  cancelled: "bg-danger",
};

function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    setLoading(true);
    setError("");
    try {
      if (user) {
        const data = await api.getMyOrders();
        setOrders(data);
      } else if (email.trim()) {
        const data = await api.getOrdersByEmail(email.trim());
        setOrders(data);
      } else {
        setError("Log in or enter your email to view orders.");
        setOrders([]);
      }
    } catch (err) {
      setError(err.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadOrders();
    }
  }, [user]);

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-4">Order History</h1>

      {!user && (
        <div className="card shadow-sm border-0 p-4 mx-auto mb-4" style={{ maxWidth: 480 }}>
          <p className="text-muted small mb-2">Look up orders by email</p>
          <div className="input-group">
            <input
              type="email"
              className="form-control"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="button" className="btn btn-warning" onClick={loadOrders}>
              Search
            </button>
          </div>
          <p className="mt-2 small mb-0">
            Or <Link to="/login">log in</Link> to see orders automatically.
          </p>
        </div>
      )}

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-warning" role="status" />
        </div>
      )}

      {error && <div className="alert alert-warning text-center">{error}</div>}

      {!loading && orders.length === 0 && !error && user && (
        <p className="text-center text-muted">No orders yet. <Link to="/menu">Start ordering</Link></p>
      )}

      <div className="row g-4">
        {orders.map((order) => (
          <div className="col-md-6" key={order._id}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="text-muted small">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                  <span className={`badge ${statusBadge[order.status] || "bg-secondary"}`}>
                    {order.status}
                  </span>
                </div>
                <h5 className="mb-2">{order.customerName}</h5>
                <ul className="list-unstyled small mb-2">
                  {order.items.map((line, idx) => (
                    <li key={idx}>
                      {line.name} × {line.quantity} — {line.price * line.quantity} EGP
                    </li>
                  ))}
                </ul>
                <p className="fw-bold mb-0 text-primary">Total: {order.total} EGP</p>
                {order.deliveryAddress && (
                  <p className="small text-muted mt-2 mb-0">📍 {order.deliveryAddress}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
