import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { useCart } from "../context/CartContext";

const MENU_COVER_FALLBACKS = {
  "Cheese Fries":
    "https://t4.ftcdn.net/jpg/09/66/52/71/360_F_966527167_xFs4xV0j3JqmacSFuy2Fze2zTulVaLJK.jpg",
  "Fresh Lemonade":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEV1ONWyiG0J52lOlJwCcXt5seFuduNusBXw&s",
  "Chocolate Brownie":
    "data:image/jpeg;base64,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",
};

const CATEGORIES = [
  { value: "", label: "All" },
  { value: "burgers", label: "Burgers" },
  { value: "pizza", label: "Pizza" },
  { value: "salads", label: "Salads" },
  { value: "sides", label: "Sides" },
  { value: "drinks", label: "Drinks" },
  { value: "desserts", label: "Desserts" },
];

function Menu() {
  const [menu, setMenu] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .getMenu(category || undefined)
      .then(setMenu)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  const handleAdd = (item) => {
    addToCart(item);
  };

  const getCoverImage = (item) =>
    item.image || MENU_COVER_FALLBACKS[item.name] || null;

  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold">Our Menu</h1>
        <p className="text-muted">
          Choose from burgers, pizza, salads, and more
        </p>
      </div>

      <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            type="button"
            className={`btn ${category === cat.value ? "btn-warning" : "btn-outline-dark"}`}
            onClick={() => setCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" role="status" />
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="row g-4">
          {menu.map((item) => (
            <div className="col-md-6 col-lg-4" key={item._id}>
              <div className="card h-100 shadow-sm border-0 menu-card">
                {getCoverImage(item) && (
                  <img
                    src={getCoverImage(item)}
                    className="card-img-top menu-cover"
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => {
                      const fallback = MENU_COVER_FALLBACKS[item.name];
                      if (fallback && e.target.src !== fallback) {
                        e.target.src = fallback;
                      }
                    }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <span className="badge bg-secondary align-self-start mb-2 text-capitalize">
                    {item.category}
                  </span>
                  <h5>{item.name}</h5>
                  <p className="text-muted small flex-grow-1">
                    {item.description}
                  </p>
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <strong className="text-primary">{item.price} EGP</strong>
                    <button
                      type="button"
                      className="btn btn-warning"
                      onClick={() => handleAdd(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && menu.length === 0 && (
        <p className="text-center text-muted">No items in this category.</p>
      )}
    </div>
  );
}

export default Menu;
