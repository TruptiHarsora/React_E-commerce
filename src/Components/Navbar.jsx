import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { FcLike } from "react-icons/fc";

const Navbar = () => {
  return (
    <div className="container-fluid bg-dark-subtle p-2 d-flex align-items-center justify-content-between fs-5 ">
      {/* <div className="container-fluid bg-dark-subtle p-2 d-flex gap-3 align-Item-center justify-content-center fs-5">
        <Link className="mx-3 text-black text-decoration-none fw-bolder" to="/">Home</Link>
        <Link className="mx-3 text-black text-decoration-none fw-bolder" to="/about">About</Link>
        <Link className="mx-3 text-black text-decoration-none fw-bolder" to="/contact">ContactUs</Link>
        <Link className="mx-3 text-black text-decoration-none fw-bolder" to="/products">All Products</Link>
      </div> */}
      <div style={{ border: "2px solid black" }}>
        <NavLink to="/" className="fw-bold text-black">
          LOGO
        </NavLink>
      </div>
      <div className="d-flex gap-3 justify-content-center">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Products
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Contact
        </NavLink>
      </div>
      <div className="d-flex gap-3">
        <NavLink to="/products/cart" className="fw-bold fs-4 text-dark ">
          <span style={{position:"absolute", top:"0px", right:"5rem", color:"#0d6efd", fontSize:"1rem"}} className=" badge ">
            99
          </span>
           <FaShoppingCart />
        </NavLink>
        <NavLink to="/" className="fw-bold fs-4 text-dark ">
          <FcLike />
        </NavLink>
        <NavLink to="/login" className="fw-bold fs-4 text-dark ">
          <FaUserCircle />
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
