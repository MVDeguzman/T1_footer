import React from "react";
import "./App.css";
import logoImg from "./logo.png";

function App() {
  // Function para sa navigation logic
  const handleNavigation = (linkName) => {
    console.log(`Navigating to: ${linkName}`);
    // alert muna para makita mong gumagana
    alert(`Redirecting to ${linkName}...`);
  };

  return (
    <footer className="footer">
      {/* Top Section */}
      <div className="footer-top">
        <div className="footer-logo">
          <img src={logoImg}
          alt="Lumé Logo"
          className="logo-image"/>
          
        </div>

        <div className="footer-info">
          <p>Lumé@gmail.com</p>
          <p>09123456789</p>
          <p>Lucena City, Quezon Province</p>
        </div>

        <div className="footer-links">
          {/* onClick sa mga links */}
          <p onClick={() => handleNavigation("Privacy Policy")}>Privacy Policy</p>
          <p onClick={() => handleNavigation("Terms & Conditions")}>Terms & Conditions</p>
        </div>

        <div className="footer-links">
          <p onClick={() => handleNavigation("Web Design")}>Web Design</p>
          <p onClick={() => handleNavigation("Support")}>Support</p>
          <p onClick={() => handleNavigation("FAQs")}>FAQs</p>
        </div>
      </div>

      {/* Middle Section */}
      <div className="footer-middle">
        <div className="footer-column">
          {/* onClick  sa About Us, Contact Us, etc. */}
          <p onClick={() => handleNavigation("About Us")}>ABOUT US</p>
          <p onClick={() => handleNavigation("Contact Us")}>CONTACT US</p>
          <p onClick={() => handleNavigation("Affiliates")}>AFFILIATES</p>
          <p onClick={() => handleNavigation("Resources")}>RESOURCES</p>
        </div>

        <div className="footer-column">
          <p>BAROTEA, J</p>
          <p>AGUILERA, JK</p>
          <p>CAMUNAG, DI</p>
          <p>CAPISTRANO, C</p>
        </div>

        <div className="footer-column">
          <p>CHUA, C</p>
          <p>DALUMPINES, GB</p>
          <p>DE GUZMAN, MV</p>
          <p>DOMANICO, EP</p>
        </div>

        <div className="footer-column">
          <p>ELUMBA, A</p>
          <p>ENDOZO, CJ</p>
          <p>GUIRUELA, AM</p>
          <p>HUFANA, AM</p>
        </div>

        <div className="footer-column">
          <p>LACUESTA, ZL</p>
          <p>OABEL, KI</p>
          <p>RANCES, FJ</p>
          <p>SEPILLO, CK</p>
        </div>
      </div>

      {/* Divider */}
      <hr className="footer-line" />

      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="social-icons">
          <div className="icon" onClick={() => handleNavigation("Facebook")}>f</div>
          <div className="icon" onClick={() => handleNavigation("Twitter")}>t</div>
          <div className="icon" onClick={() => handleNavigation("Reddit")}>r</div>
          <div className="icon" onClick={() => handleNavigation("Google Plus")}>g+</div>
          <div className="icon" onClick={() => handleNavigation("Dot Icon")}>•</div>
        </div>

        <p className="copyright">© Copyright. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default App;