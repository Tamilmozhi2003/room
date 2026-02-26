import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";

import image18 from "../assets/images/about1.jpg";

function Home() {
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
      <section className="py-5 bg-light">
  <div className="container">

    <div className="row align-items-center">

      {/* Left Side Image */}
      <div className="col-md-6 text-center">
        <img
          src={image18}
          className="img-fluid rounded shadow"
          alt="Hotel Room"
        />
      </div>
<br></br>
      {/* Right Side Content */}
      <div className="col-md-6">
        <h2 className="fw-bold mb-3">Luxury Hotel Rooms</h2>

        <p className="text-muted">
          Enjoy a comfortable and relaxing stay in our beautifully designed
          hotel rooms. Our rooms are equipped with modern facilities and
          elegant interiors to provide a peaceful and memorable experience
          for every guest.
        </p>

        <p className="text-muted">
          Whether you are traveling for business or vacation, our hotel offers
          premium rooms with excellent service, cozy beds, and all the
          amenities needed for a perfect stay.
        </p>

        <ul className="list-unstyled mt-3">
          <li>✔ Comfortable Luxury Rooms</li>
          <li>✔ Free High-Speed WiFi</li>
          <li>✔ 24/7 Room Service</li>
          <li>✔ Air Conditioned Rooms</li>
        </ul>

        <Link to="/Products" className="btn btn-primary mt-3">
          Book Your Room
        </Link>
      </div>

    </div>

  </div>
</section>
<section id="booking" class="py-5 bg-light">
  <div class="container">
    <h2 class="text-center mb-4 fw-bold">Book Your Room</h2>

    <div class="row justify-content-center">
      <div class="col-md-8">
        <div class="card shadow p-4">
          <form>
            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Full Name</label>
                <input type="text" class="form-control" required/>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Phone Number</label>
                <input type="tel" class="form-control" required/>
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Select Room</label>
                <select class="form-select">
                  <option>Classic Room</option>
                  <option>Premium Room</option>
                  <option>VIP Hall</option>
                </select>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Number of Guests</label>
                <input type="number" class="form-control"/>
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Booking Date</label>
                <input type="date" class="form-control"/>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Time</label>
                <input type="time" class="form-control"/>
              </div>
            </div>

            <Link to="/Contact" type="submit" class="btn btn-danger w-100">Confirm Booking</Link>
          </form>
        </div>
      </div>
    </div>

  </div>
</section>
<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center fw-bold mb-5">⭐ What Our Guests Say</h2>

<div class="row g-4">


<div class="col-md-4">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Priya Sharma</h5>
<p class="text-warning mb-2">★★★★★</p>
<p class="text-muted">
The hotel rooms were very clean and comfortable. The staff was friendly 
and the service was excellent. I really enjoyed my stay here.
</p>
</div>
</div>


<div class="col-md-4">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Rahul Verma</h5>
<p class="text-warning mb-2">★★★★★</p>
<p class="text-muted">
Amazing experience! The rooms were luxurious and the restaurant food 
was delicious. Highly recommended for family vacations.
</p>
</div>
</div>

<div class="col-md-4">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Anjali Kapoor</h5>
<p class="text-warning mb-2">★★★★★</p>
<p class="text-muted">
Beautiful rooms with modern facilities. The hotel location is perfect 
and the booking process was very smooth and easy.
</p>
</div>
</div>

</div>




<div class="row g-4 mt-3">

<div class="col-md-4">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Vikram Singh</h5>
<p class="text-warning mb-2">★★★★★</p>
<p class="text-muted">
Great hospitality and very comfortable stay. The staff ensured we had 
everything we needed during our visit.
</p>
</div>
</div>

<div class="col-md-4">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Meera Nair</h5>
<p class="text-warning mb-2">★★★★★</p>
<p class="text-muted">
Wonderful atmosphere and excellent room service. I will definitely 
book this hotel again on my next trip.
</p>
</div>
</div>

<div class="col-md-4">
<div class="card border-0 shadow-sm p-4 h-100">
<h5 class="fw-bold">Arjun Patel</h5>
<p class="text-warning mb-2">★★★★★</p>
<p class="text-muted">
The hotel is very clean and well maintained. The rooms are spacious 
and the overall service is fantastic.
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

export default Home;