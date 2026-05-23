import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero-section text-white text-center">
        <div className="container py-5">
          <h1 className="display-4 fw-bold">Delicious Food, Delivered Fast</h1>
          <p className="lead col-lg-8 mx-auto">
            Browse our menu, build your cart, and place orders in minutes. Fresh ingredients,
            restaurant-quality meals at your doorstep.
          </p>
          <div className="mt-4">
            <Link to="/menu" className="btn btn-warning btn-lg me-2">
              View Menu
            </Link>
            <Link to="/cart" className="btn btn-outline-light btn-lg">
              Go to Cart
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="text-center mb-5">Popular Dishes</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
                className="card-img-top"
                alt="Burger"
              />
              <div className="card-body">
                <h5>Classic Burger</h5>
                <p className="text-muted">Juicy patty with fresh toppings</p>
                <Link to="/menu" className="btn btn-primary">
                  Order Now
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src="https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=600"
                className="card-img-top"
                alt="Pizza"
              />
              <div className="card-body">
                <h5>Margherita Pizza</h5>
                <p className="text-muted">Cheesy pizza with basil</p>
                <Link to="/menu" className="btn btn-success">
                  Order Now
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"
                className="card-img-top"
                alt="Salad"
              />
              <div className="card-body">
                <h5>Garden Salad</h5>
                <p className="text-muted">Light and healthy choice</p>
                <Link to="/menu" className="btn btn-outline-primary">
                  Order Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-5">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-md-4">
              <div className="feature-icon">🚀</div>
              <h5>Fast Delivery</h5>
              <p className="text-muted">Hot meals delivered within 30–45 minutes.</p>
            </div>
            <div className="col-md-4">
              <div className="feature-icon">🥗</div>
              <h5>Fresh Ingredients</h5>
              <p className="text-muted">We source quality produce every day.</p>
            </div>
            <div className="col-md-4">
              <div className="feature-icon">💳</div>
              <h5>Easy Checkout</h5>
              <p className="text-muted">Simple cart and secure order tracking.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
