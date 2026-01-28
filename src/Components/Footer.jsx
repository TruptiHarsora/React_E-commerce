import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-4">
      <div className="container">
        <div className="row">
          {/* About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">E-Commerce </h5>
            <p>
              We build modern, responsive websites with smooth animations and
              intuitive UI for an exceptional user experience.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  About
                </Link>
              </li>
              <li>
                <Link to="/products" className=" footer-link">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className=" footer-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Follow Us</h5>
            <div className="d-flex gap-3">
              <Link
                href="#"
                className="text-light fs-5 social-icon"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </Link>
              <Link
                href="#"
                className="text-light fs-5 social-icon"
                aria-label="Twitter"
              >
                <FaTwitter />
              </Link>
              <Link
                href="#"
                className="text-light fs-5 social-icon"
                aria-label="Instagram"
              >
                <FaInstagram />
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-4 border-top border-secondary pt-3">
          <p className="mb-0 small">
            &copy; 2026 YourCompany. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
