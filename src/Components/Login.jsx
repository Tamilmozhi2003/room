import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function login() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor:'hsl(71, 67%, 57%)' }}
      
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

<div className="container d-flex justify-content-center align-items-center vh-100">

  <div className="card shadow p-4" style={{width:"350px"}}>
    
    <h3 className="text-center text-warning fw-bold mb-4">
      Luxury Stay Login
    </h3>

    <form>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input 
          type="email" 
          className="form-control" 
          placeholder="Enter your email"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input 
          type="password" 
          className="form-control" 
          placeholder="Enter your password"
        />
      </div>

      <div className="mb-3 form-check">
        <input type="checkbox" className="form-check-input"/>
        <label className="form-check-label">Remember me</label>
      </div>

      <Link to="/sign" className="btn btn-warning w-100 fw-bold">
        Login
      </Link>

      <p className="text-center mt-3">
        Don't have an account? 
        <Link to="/sign"> Sign Up</Link>
      </p>

    </form>

  </div>

</div>




<footer class="bg-dark text-light pt-5 pb-4">
  <div class="container">

    <div class="row g-4">

    
      <div class="col-md-3">
        <h4 class="fw-bold text-warning">Luxury Stay</h4>
        <p class="small">
          Luxury Stay offers elegant rooms, premium hospitality, 
          and a relaxing environment for travelers and families. 
          Enjoy comfort, style, and unforgettable experiences.
        </p>
      </div>

     
      <div class="col-md-3">
        <h5 class="fw-bold">Hotel Facilities</h5>
        <p class="small mb-1">✔ Luxury Rooms</p>
        <p class="small mb-1">✔ Free Wi-Fi</p>
        <p class="small mb-1">✔ Swimming Pool</p>
        <p class="small mb-1">✔ Restaurant & Bar</p>
        <p class="small mb-1">✔ 24/7 Room Service</p>
      </div>

     
      <div class="col-md-3">
        <h5 class="fw-bold">Contact Us</h5>
        <p class="small mb-1">📍 21 Beach Road, Goa, India</p>
        <p class="small mb-1">📞 +91 98765 43210</p>
        <p class="small mb-1">📧 luxurystay@email.com</p>
        <p class="small">🕒 Open 24 Hours</p>
      </div>

      <div class="col-md-3">
        <h5 class="fw-bold">Special Offers</h5>
        <p class="small">
          Get exclusive hotel deals, discounts, and travel updates.
        </p>

        <div class="input-group">
          <input type="email" class="form-control" placeholder="Enter your email"/>
          <button class="btn btn-warning">Subscribe</button>
        </div>
      </div>

    </div>

    <hr class="border-light mt-4"></hr>

    <div class="text-center small">
      © 2026 Luxury Stay Hotel. Designed for comfort & luxury.
    </div>

  </div>
</footer>


      </>
  );
}

export default login;