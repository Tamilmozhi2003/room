import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image1 from "../assets/images/home.jpg";
import image2 from "../assets/images/about.jpg";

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

<div className="text-dark">
  <section
    className="text-center text-white d-flex align-items-center justify-content-center"
    style={{
      backgroundImage: `url(${image1})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "90vh",
    }}
  >
    <div className="container py-5">
      <div className="row justify-content-center text-center">

        <div className="col-md-7">

          <h1 className="fw-bold display-5">
            🏨 Luxury Hotel Room Booking
          </h1>

          <p className="mb-4 text-white fw-bold">
            Experience comfort, elegance, and unforgettable hospitality.  
            Our hotel offers beautifully designed rooms, world-class dining,
            relaxing ambience, and exceptional service to make your stay
            truly memorable. 
          </p>

          <p className="mb-4 text-white">
            ✔ Spacious Luxury Rooms <br/>
            ✔ Free WiFi & Premium Facilities <br/>
            ✔ Restaurant & Room Service <br/>
            ✔ 24/7 Customer Support
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/Book" className="btn btn-warning px-4 py-2 fw-bold">
              Book Your Room
            </Link>

            <Link to="/Products" className="btn btn-outline-light px-4 py-2 fw-bold">
              View Rooms
            </Link>
          </div>

        </div>

      </div>
    </div>
  </section>
</div>
<br></br>

<section class="py-5 bg-danger-subtle">
<div class="container">
  <div class="card shadow-lg p-4  bg-danger-subtle">
    <form>
      <div class="row g-3 align-items-end">

       
        <div class="col-md-3">
          <label class="form-label fw-bold">Check In</label>
          <input type="date" class="form-control"/>
        </div>

        
        <div class="col-md-3">
          <label class="form-label fw-bold">Check Out</label>
          <input type="date" class="form-control"/>
        </div>

        
        <div class="col-md-2">
          <label class="form-label fw-bold">Rooms</label>
          <select class="form-select">
            <option>1 Room</option>
            <option>2 Rooms</option>
            <option>3 Rooms</option>
            <option>4 Rooms</option>
          </select>
        </div>

        <div class="col-md-2">
          <label class="form-label fw-bold">Guests</label>
          <select class="form-select">
            <option>1 Guest</option>
            <option>2 Guests</option>
            <option>3 Guests</option>
            <option>4 Guests</option>
            <option>5+ Guests</option>
          </select>
        </div>

    
        <div class="col-md-2">
          <button type="submit" class="btn btn-danger w-100 fw-bold">
            Search
          </button>
        </div>

      </div>
    </form>
  </div>
</div>
</section>

<section class="py-5 bg-light">
  <div class="container">
    <div class="row align-items-center">

  
      <div class="col-md-6 mb-4 mb-md-0">
        <img src={image2}
             class="img-fluid rounded shadow"
             alt="Hotel Room"/>
      </div>

      
      <div class="col-md-6">
        <h2 class="fw-bold mb-3">Luxury Hotel Experience</h2>

        <p class="text-muted">
          Enjoy a peaceful and comfortable stay in our beautifully designed
          rooms with modern amenities and premium hospitality services.
          Perfect for family vacations, business trips, and special occasions.
        </p>

      
        <div class="row mt-4">

          <div class="col-6 mb-3">
            <div class="p-3 bg-white shadow-sm rounded text-center">
               <div class="fs-3 text-primary">📶</div>
              <h5 class="fw-bold text-danger">Free WiFi</h5>
              <p class="small text-muted mb-0">High-speed internet</p>
            </div>
          </div>

          <div class="col-6 mb-3">
            <div class="p-3 bg-white shadow-sm rounded text-center">
                <div class="fs-3 text-danger">🍽</div>
              <h5 class="fw-bold text-danger">Room Service</h5>
              <p class="small text-muted mb-0">24/7 in-room dining</p>
            </div>
          </div>

          <div class="col-6">
            <div class="p-3 bg-white shadow-sm rounded text-center">
               <div class="fs-3 text-success">🏊</div>
              <h5 class="fw-bold text-danger">Swimming Pool</h5>
              <p class="small text-muted mb-0">Luxury outdoor pool</p>
            </div>
          </div>

          <div class="col-6">
            <div class="p-3 bg-white shadow-sm rounded text-center">
               <div class="fs-3 text-warning">🚗</div>
              <h5 class="fw-bold text-danger">Parking</h5>
              <p class="small text-muted mb-0">Free secure parking</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  </div>
</section>

<div class="facility-bar py-2">
  <div class="container">
    <div class="row text-center">

      <div class="col-md-3 facility-item">
        <i class="bi bi-cup-hot-fill text-warning"></i>
        Breakfast Included
        <span class="star">✦</span>
      </div>

      <div class="col-md-3 facility-item">
        <i class="bi bi-water text-warning"></i>
        Swimming Pool
        <span class="star">✦</span>
      </div>

      <div class="col-md-3 facility-item">
        <i class="bi bi-wifi text-warning"></i>
        High Speed Wifi
        <span class="star">✦</span>
      </div>

      <div class="col-md-3 facility-item">
        <i class="bi bi-heart-pulse-fill text-warning"></i>
        Spa & Wellness
         <span class="star">✦</span>
      </div>

    </div>
  </div>
</div>
<section class="py-5">
<div class="container">

<div class="text-center mb-5 section-title">
<h1>HOTEL FACILITIES</h1>
<h2 class="fw-bold mt-2">Relax with Premium Facilities</h2>
</div>

<div class="row g-4">

<div class="col-md-4 ">
<div class="facility-card highlight-card  bg-info-subtle">
<i class="bi bi-cup-hot-fill facility-icon"></i>
<h4 class="fw-bold">Breakfast Included</h4>
<p>Start your day with a complimentary breakfast served fresh every morning with a variety of delicious options.</p>
</div>
</div>

<div class="col-md-4">
<div class="facility-card  bg-info-subtle">
<i class="bi bi-water facility-icon"></i>
<h4 class="fw-bold">Swimming Pool</h4>
<p>Enjoy a refreshing swim in our modern swimming pool designed for relaxation and leisure.</p>
</div>
</div>

<div class="col-md-4">
<div class="facility-card  bg-info-subtle">
<i class="bi bi-wifi facility-icon"></i>
<h4 class="fw-bold">High Speed Wifi</h4>
<p>Stay connected with complimentary high-speed internet access available in all rooms and hotel areas.</p>
</div>
</div>

<div class="col-md-4">
<div class="facility-card  bg-info-subtle">
<i class="bi bi-flower1 facility-icon"></i>
<h4 class="fw-bold">Spa & Wellness</h4>
<p>Relax your body and mind with our premium spa treatments and wellness therapies.</p>
</div>
</div>

<div class="col-md-4">
<div class="facility-card  bg-info-subtle">
<i class="bi bi-car-front-fill facility-icon"></i>
<h4 class="fw-bold">Airport Pick-Up & Drop</h4>
<p>Convenient airport pickup and drop services are available for a smooth and comfortable journey.</p>
</div>
</div>

<div class="col-md-4">
<div class="facility-card  bg-info-subtle">
<i class="bi bi-heart-pulse-fill facility-icon"></i>
<h4 class="fw-bold">Fitness Center</h4>
<p>Maintain your workout routine with our fully equipped gym and modern fitness facilities.</p>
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