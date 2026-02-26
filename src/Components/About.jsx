import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image15 from "../assets/images/menu1.jpg";
import image16 from "../assets/images/cus1.jpg";
import image17 from "../assets/images/cus2.jpg";
function About() {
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
   
<div class="container py-5">

<h2 class="text-center fw-bold mb-5">Discover Our Delicious Menu</h2>

<div class="row">



<div class="col-md-6">

<div class="menu-item">
<img src="https://images.unsplash.com/photo-1603133872878-684f208fb84b" class="menu-img"/>
<div class="menu-content">
<div class="menu-title">
Burst Tomato Pasta


</div>

</div>
</div>

<div class="menu-item">
<img src="https://images.unsplash.com/photo-1593560708920-61dd98c46a4e" class="menu-img"/>
<div class="menu-content">
<div class="menu-title">
Tomato Margherita


</div>

</div>
</div>

<div class="menu-item">
<img src="https://images.unsplash.com/photo-1550547660-d9450f859349" class="menu-img"/>
<div class="menu-content">
<div class="menu-title">
Cheese Burger


</div>

</div>
</div>

<div class="menu-item">
<img src="https://images.unsplash.com/photo-1505253716362-afaea1d3d1af" class="menu-img"/>
<div class="menu-content">
<div class="menu-title">
Citrus Burst Delight


</div>

</div>
</div>

</div>




<div class="col-md-6">

<div class="menu-item">
<img src={image15} class="menu-img"/>
<div class="menu-content">
<div class="menu-title">
Chocolate Vanilla Cake

</div>

</div>
</div>

<div class="menu-item">
<img src="https://images.unsplash.com/photo-1604382355076-af4b0eb60143" class="menu-img"/>
<div class="menu-content">
<div class="menu-title">
Pepperoni Paradise Pie

</div>

</div>
</div>

<div class="menu-item">
<img src="https://images.unsplash.com/photo-1594007654729-407eedc4be65" class="menu-img"/>
<div class="menu-content">
<div class="menu-title">
Caprese Carnival Crust

</div>

</div>
</div>

<div class="menu-item">
<img src="https://images.unsplash.com/photo-1551024601-bec78aea704b" class="menu-img"/>
<div class="menu-content">
<div class="menu-title">
Chocolate Milkshake

</div>

</div>
</div>

</div>

</div>
</div>

<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center section-title mb-5">Guests Are Saying</h2>

<div class="row g-4">


<div class="col-md-6">
<div class="review-card">

<div class="mb-2">
<span class="star">★★★★★</span>
<span class="ms-2">5.0</span>
</div>

<h4 class="review-title">Professional and Friendly!</h4>

<p class="text-muted">
Our stay was absolutely wonderful. The staff were very welcoming 
and helpful throughout our visit. The rooms were clean, spacious, 
and beautifully designed.
</p>

<div class="d-flex align-items-center mt-3">
<img src={image16} class="guest-img me-3"/>
<div>
<h6 class="mb-0">Jenny Wilson</h6>
<small class="text-muted">Happy Guest</small>
</div>
</div>

</div>
</div>


<div class="col-md-6">
<div class="review-card">

<div class="mb-2">
<span class="star">★★★★★</span>
<span class="ms-2">5.0</span>
</div>

<h4 class="review-title">Excellent Hospitality!</h4>

<p class="text-muted">
The hotel provided exceptional service from check-in to check-out. 
The atmosphere was relaxing, and the facilities were top class. 
Highly recommended for travelers.
</p>

<div class="d-flex align-items-center mt-3">
 
<img src={image17} class="guest-img me-3"/>
<div>
  
<h6 class="mb-0">Bessie Cooper</h6>
<small class="text-muted">Happy Guest</small>
</div>
</div>

</div>
</div>

</div>

</div>
</section>
<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center fw-bold mb-5">🔥 Special Offers</h2>

<div class="row g-4">


<div class="col-md-4">
<div class="card border-0 shadow-sm h-100">
<div class="card-body text-center">
<h4 class="fw-bold text-danger">Weekend Offer</h4>
<p class="text-muted">
Enjoy a relaxing weekend stay with a special discount on
luxury rooms. Perfect for couples and families.
</p>
<h5 class="text-success">25% OFF</h5>
<button class="btn btn-dark mt-2">Book Now</button>
</div>
</div>
</div>


<div class="col-md-4">
<div class="card border-0 shadow-sm h-100">
<div class="card-body text-center">
<h4 class="fw-bold text-danger">Family Package</h4>
<p class="text-muted">
Book a family suite and enjoy complimentary breakfast
and special room service during your stay.
</p>
<h5 class="text-success">30% OFF</h5>
<button class="btn btn-dark mt-2">Book Now</button>
</div>
</div>
</div>


<div class="col-md-4">
<div class="card border-0 shadow-sm h-100">
<div class="card-body text-center">
<h4 class="fw-bold text-danger">Holiday Deal</h4>
<p class="text-muted">
Celebrate your holidays with our luxury rooms and
exclusive dining experience at discounted prices.
</p>
<h5 class="text-success">20% OFF</h5>
<button class="btn btn-dark mt-2">Book Now</button>
</div>
</div>
</div>

</div>




<div class="row g-4 mt-3">

<div class="col-md-4">
<div class="card border-0 shadow-sm h-100">
<div class="card-body text-center">
<h4 class="fw-bold text-danger">Honeymoon Special</h4>
<p class="text-muted">
Romantic room decoration, candlelight dinner,
and luxury suite experience for couples.
</p>
<h5 class="text-success">35% OFF</h5>
<button class="btn btn-dark mt-2">Book Now</button>
</div>
</div>
</div>

<div class="col-md-4">
<div class="card border-0 shadow-sm h-100">
<div class="card-body text-center">
<h4 class="fw-bold text-danger">Early Booking</h4>
<p class="text-muted">
Book your room in advance and enjoy a
special discount on your stay.
</p>
<h5 class="text-success">15% OFF</h5>
<button class="btn btn-dark mt-2">Book Now</button>
</div>
</div>
</div>

<div class="col-md-4">
<div class="card border-0 shadow-sm h-100">
<div class="card-body text-center">
<h4 class="fw-bold text-danger">Long Stay Offer</h4>
<p class="text-muted">
Stay for more than 3 nights and receive
extra discounts and free breakfast.
</p>
<h5 class="text-success">40% OFF</h5>
<button class="btn btn-dark mt-2">Book Now</button>
</div>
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

export default About;