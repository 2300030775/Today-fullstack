import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="footer-content">

        {/* LEFT SECTION */}
        <div className="footer-column footer-brand">
          <h2 className="footer-logo">TutorApp</h2>

          <p>
            Home Tutor Platform<br />
            Learn Anytime, Anywhere<br />
            India
          </p>

          <p className="footer-email">support@tutorapp.com</p>
          <p className="footer-phone">+91 98765 43210</p>

          <h4 className="footer-follow-title">Follow us</h4>
          <div className="footer-icons">
            <i className="fa-brands fa-youtube"></i>
            <i className="fa-brands fa-linkedin"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-github"></i>
          </div>
        </div>

        {/* ROADMAPS */}
        <div className="footer-column">
          <h3>Courses</h3>
          <a href="#">Maths</a>
          <a href="#">Science</a>
          <a href="#">English</a>
          <a href="#">Programming</a>
          <a href="#">More Courses</a>
        </div>

        {/* CAREER PATHS */}
        <div className="footer-column">
          <h3>Paths</h3>
          <a href="#">Become a Tutor</a>
          <a href="#">Student Learning Path</a>
          <a href="#">Exam Preparation</a>
          <a href="#">Online Classes</a>
        </div>

        {/* RESOURCES */}
        <div className="footer-column">
          <h3>Resources</h3>
          <a href="#">Study Materials</a>
          <a href="#">Notes</a>
          <a href="#">Video Lectures</a>
          <a href="#">Practice Tests</a>
        </div>

        {/* COMPANY */}
        <div className="footer-column">
          <h3>Company</h3>
          <a href="#">About Us</a>
          <a href="#">Contact Us</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 TutorApp. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
