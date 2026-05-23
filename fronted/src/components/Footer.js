import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer text-white mt-auto">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="text-warning">FreshBite</h5>
            <p className="text-secondary mb-0">
              Order delicious meals online. Fast delivery, fresh ingredients, and great prices.
            </p>
          </div>
          <div className="col-md-4">
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6>Contact</h6>
            <p className="text-secondary mb-1">123 Food Street, Cairo</p>
            <p className="text-secondary mb-1">hello@freshbite.com</p>
            <p className="text-secondary mb-0">+20 100 000 0000</p>
          </div>
        </div>
      </div>
      <div className="text-center py-3 border-top border-secondary">
        <small>© {new Date().getFullYear()} FreshBite Food Ordering. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;
