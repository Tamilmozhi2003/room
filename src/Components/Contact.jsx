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
        style={{ backgroundColor: 'hsl(71, 67%, 57%)' }}
      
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

     <div className="container py-5">

  <div className="text-center mb-5">
    <h2 className="fw-bold text-primary">Contact Our Hotel</h2>
    <p className="text-muted">
      Get in touch with us for room reservations, special offers, or any inquiries.
    </p>
  </div>

  <div className="row g-4">

    {/* Hotel Contact Info */}
    <div className="col-md-6">
      <div className="card shadow border-0 p-4 bg-light h-100">

        <h5 className="fw-bold mb-3">📍 Hotel Location</h5>
        <p className="text-muted">
          Royal Stay Hotel,<br/>
          MG Road,<br/>
          Kochi, Kerala
        </p>

        <h5 className="fw-bold mt-4 mb-3">📞 Phone</h5>
        <p className="text-muted">+91 98765 12345</p>

        <h5 className="fw-bold mt-4 mb-3">📧 Email</h5>
        <p className="text-muted">info@royalstayhotel.com</p>

        <h5 className="fw-bold mt-4 mb-3">🕒 Reception Hours</h5>
        <p className="text-muted">
          24 Hours Front Desk Service <br/>
          Check-in: 2:00 PM <br/>
          Check-out: 12:00 PM
        </p>

      </div>
    </div>

    {/* Contact Form */}
    <div className="col-md-6">
      <div className="card shadow border-0 p-4 h-100">

        <h4 className="fw-bold text-primary mb-4">Send Booking Inquiry</h4>

        <form>

          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Guest Name"/>
          </div>

          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Email Address"/>
          </div>

          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Phone Number"/>
          </div>

          <div className="mb-3">
            <textarea className="form-control" rows="4" placeholder="Booking Details / Message"></textarea>
          </div>

          <button className="btn btn-primary w-100 fw-bold">
            Send Inquiry
          </button>

        </form>

      </div>
    </div>

  </div>

</div>

<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center fw-bold mb-5">Why Contact Us</h2>

<div class="row g-4 text-center">


<div class="col-md-3">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">24/7 Support</h5>
<p class="text-muted small">
Our hotel support team is available anytime to help you with room bookings,
reservations, and inquiries.
</p>
</div>
</div>


<div class="col-md-3">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Easy Reservations</h5>
<p class="text-muted small">
Contact us directly to make quick and easy room reservations
with the best available prices.
</p>
</div>
</div>


<div class="col-md-3">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Special Offers</h5>
<p class="text-muted small">
Get information about exclusive hotel deals, seasonal discounts,
and special packages for guests.
</p>
</div>
</div>


<div class="col-md-3">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Personal Assistance</h5>
<p class="text-muted small">
Our friendly staff will guide you in choosing the perfect room
for a comfortable and memorable stay.
</p>
</div>
</div>

</div>

</div>
</section>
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

export default Contact;