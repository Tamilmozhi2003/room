import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image3 from "../assets/images/p1.jpg";
import image4 from "../assets/images/p2.jpg";
import image5 from "../assets/images/p3.jpg";
import image6 from "../assets/images/p4.jpg";
import image7 from "../assets/images/p5.jpg";
import image8 from "../assets/images/p6.jpg";
import image9 from "../assets/images/p7.jpg";
import image10 from "../assets/images/p8.jpg";
import image11 from "../assets/images/p9.jpg";
import image12 from "../assets/images/p10.jpg";
import image13 from "../assets/images/p11.jpg";
import image14 from "../assets/images/p12.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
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

      <div className="container py-5">
  <h3 className="text-center fw-bold text-primary mb-5">
    🏨 Explore Our Room Types
  </h3>

  <div className="row text-center justify-content-center g-4">

    {/* Category 1 */}
    <div className="col-6 col-md-3">
      <img
        src={image3}
        className="img-fluid rounded-circle shadow mb-3"
        style={{ width: "150px", height: "150px", objectFit: "cover" }}
        alt="Standard Room"
      />
      <h6 className="fw-bold">Standard Room</h6>
      <p className="small text-muted">
        Cozy and budget-friendly room ideal for short stays.
      </p>
    </div>

    {/* Category 2 */}
    <div className="col-6 col-md-3">
      <img
        src={image4}
        className="img-fluid rounded-circle shadow mb-3"
        style={{ width: "150px", height: "150px", objectFit: "cover" }}
        alt="Luxury Room"
      />
      <h6 className="fw-bold">Luxury Room</h6>
      <p className="small text-muted">
        Stylish interiors with premium comfort and amenities.
      </p>
    </div>

    {/* Category 3 */}
    <div className="col-6 col-md-3">
      <img
        src={image5}
        className="img-fluid rounded-circle shadow mb-3"
        style={{ width: "150px", height: "150px", objectFit: "cover" }}
        alt="Couple Room"
      />
      <h6 className="fw-bold">Couple Room</h6>
      <p className="small text-muted">
        Romantic and peaceful environment for couples.
      </p>
    </div>

    {/* Category 4 */}
    <div className="col-6 col-md-3">
      <img
        src={image6}
        className="img-fluid rounded-circle shadow mb-3"
        style={{ width: "150px", height: "150px", objectFit: "cover" }}
        alt="Premium Suite"
      />
      <h6 className="fw-bold">Premium Suite</h6>
      <p className="small text-muted">
        Spacious suite with luxury facilities and beautiful views.
      </p>
    </div>

  </div>
</div>

      <div class="container py-5">
  <h3 class="text-center fw-bold text-primary mb-4">
    🏨 Our Luxury Rooms
  </h3>

  <div class="row justify-content-center g-4">

   
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image7}
             class="img-fluid rounded mb-2" alt="Deluxe Room"/>
        <h6 class="fw-bold">Deluxe Room</h6>
        <p class="small text-muted">
          Comfortable room with modern interior and king-size bed.
        </p>
        <h6 class="text-danger">₹2,999 / Night</h6>
        <a href="#" class="btn btn-primary btn-sm mt-2">Book Now</a>
      </div>
    </div>

   
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image8}
             class="img-fluid rounded mb-2" alt="Executive Room"/>
        <h6 class="fw-bold">Executive Room</h6>
        <p class="small text-muted">
          Elegant stay with balcony view and premium facilities.
        </p>
        <h6 class="text-danger">₹4,499 / Night</h6>
        <a href="#" class="btn btn-primary btn-sm mt-2">Book Now</a>
      </div>
    </div>

   
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image9}
             class="img-fluid rounded mb-2" alt="Suite Room"/>
        <h6 class="fw-bold">Suite Room</h6>
        <p class="small text-muted">
          Spacious luxury suite with living area and mini bar.
        </p>
        <h6 class="text-danger">₹6,999 / Night</h6>
        <a href="#" class="btn btn-primary btn-sm mt-2">Book Now</a>
      </div>
    </div>

   
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image10}
             class="img-fluid rounded mb-2" alt="Family Room"/>
        <h6 class="fw-bold">Family Room</h6>
        <p class="small text-muted">
          Perfect for family stay with extra space and comfort.
        </p>
        <h6 class="text-danger">₹5,499 / Night</h6>
        <a href="#" class="btn btn-primary btn-sm mt-2">Book Now</a>
      </div>
    </div>

  </div>

  
  <div class="row justify-content-center g-4 mt-2">

   
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image11}
             class="img-fluid rounded mb-2" alt="Single Room"/>
        <h6 class="fw-bold">Single Room</h6>
        <p class="small text-muted">
          Budget-friendly room ideal for solo travelers.
        </p>
        <h6 class="text-danger">₹1,999 / Night</h6>
        <a href="#" class="btn btn-primary btn-sm mt-2">Book Now</a>
      </div>
    </div>

   
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image12}
             class="img-fluid rounded mb-2" alt="Twin Room"/>
        <h6 class="fw-bold">Twin Room</h6>
        <p class="small text-muted">
          Twin beds with comfortable design and city view.
        </p>
        <h6 class="text-danger">₹3,499 / Night</h6>
        <a href="#" class="btn btn-primary btn-sm mt-2">Book Now</a>
      </div>
    </div>

   
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image13}
             class="img-fluid rounded mb-2" alt="Luxury Suite"/>
        <h6 class="fw-bold">Luxury Suite</h6>
        <p class="small text-muted">
          Premium suite with jacuzzi and private lounge.
        </p>
        <h6 class="text-danger">₹9,999 / Night</h6>
        <a href="#" class="btn btn-primary btn-sm mt-2">Book Now</a>
      </div>
    </div>

   
    <div class="col-6 col-md-3">
      <div class="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image14}
             class="img-fluid rounded mb-2" alt="Presidential Suite"/>
        <h6 class="fw-bold">Presidential Suite</h6>
        <p class="small text-muted">
          Ultimate luxury experience with royal facilities.
        </p>
        <h6 class="text-danger">₹14,999 / Night</h6>
        <a href="#" class="btn btn-primary btn-sm mt-2">Book Now</a>
      </div>
    </div>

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

export default product;