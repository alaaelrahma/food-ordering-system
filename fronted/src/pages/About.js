function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-6">
          <h1 className="fw-bold mb-3">About FreshBite</h1>
          <p className="lead text-muted">
            FreshBite is a modern food ordering platform built for speed, quality, and convenience.
          </p>
          <p>
            We partner with local kitchens to bring you restaurant-style burgers, pizza, salads,
            and more. Our team focuses on fresh ingredients, consistent recipes, and reliable
            delivery so every order meets your expectations.
          </p>
          <p>
            This project demonstrates a full-stack application using React, Bootstrap, Node.js,
            Express, and MongoDB — from browsing the menu to placing and tracking orders.
          </p>
          <ul className="list-unstyled mt-4">
            <li className="mb-2">✓ Online menu with categories</li>
            <li className="mb-2">✓ Shopping cart and checkout</li>
            <li className="mb-2">✓ User accounts and order history</li>
            <li className="mb-2">✓ Contact form stored in database</li>
          </ul>
        </div>
        <div className="col-lg-6">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
            alt="Restaurant"
            className="img-fluid rounded-4 shadow"
          />
        </div>
      </div>

      <section className="mt-5 pt-5 border-top">
        <h2 className="text-center mb-4">Our Team</h2>
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4">
              <h5>Kitchen Lead</h5>
              <p className="text-muted small mb-0">Quality & recipes</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4">
              <h5>Delivery Ops</h5>
              <p className="text-muted small mb-0">Fast, reliable service</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4">
              <h5>Customer Care</h5>
              <p className="text-muted small mb-0">Here when you need us</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
