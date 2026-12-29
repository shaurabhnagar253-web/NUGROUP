
import "./Footer.css";
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div>
          <h2>NU GROUP</h2>
          <p>Building Ideas. Creating Future.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div>
          <h3>Follow Us</h3>
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">LinkedIn</a>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 NU GROUP. All Rights Reserved.
      </div>

    </footer>
  );
}
