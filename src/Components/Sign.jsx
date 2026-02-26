import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(71, 67%, 57%)'}}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
       LUXURY STAY
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
           <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                      <ul className="navbar-nav align-items-lg-center">
                        <li className="nav-item mx-2">
                          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                        </li>
                     <li className="nav-item mx-2">
                          <Link to="/Products" className="nav-link text-black d-flex align-items-center">Rooms</Link>
                        </li>
                        <li className="nav-item mx-2">
                          <Link to="/About" className="nav-link text-black d-flex align-items-center">Menu</Link>
                        </li>
                        <li className="nav-item mx-2">
                          <Link to="/Book" className="nav-link text-black d-flex align-items-center">Book</Link>
                        </li>
                        
                         <li className="nav-item mx-2">
                          <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact Us</Link>
                        </li>
                
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
      <li className="nav-item mx-2 py-2">
          <a href="tel:+91 9953467892" className="btn btn-success">
            📞 Call Us: +91 8763467892
          </a>
        </li>
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div class="signup-card">

<div className="container d-flex justify-content-center align-items-center py-5">

  <div className="card shadow-lg p-4" style={{width:"400px"}}>
    
    <h3 className="text-center text-warning fw-bold mb-4">
      Luxury Stay Sign Up
    </h3>

    <form>

      <div className="mb-3">
        <label className="form-label">First Name</label>
        <input 
          type="text" 
          className="form-control" 
          placeholder="Enter first name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Last Name</label>
        <input 
          type="text" 
          className="form-control" 
          placeholder="Enter last name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input 
          type="email" 
          className="form-control" 
          placeholder="Enter your email"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Phone Number</label>
        <input 
          type="text" 
          className="form-control" 
          placeholder="Enter phone number"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input 
          type="password" 
          className="form-control" 
          placeholder="Create password"
        />
      </div>

      <button type="submit" className="btn btn-warning w-100 fw-bold">
        Create Account
      </button>

      <p className="text-center mt-3">
        Already have an account? <a href="#">Login</a>
      </p>

    </form>

  </div>

</div>
</div>


      </>
  );
}

export default Contact;