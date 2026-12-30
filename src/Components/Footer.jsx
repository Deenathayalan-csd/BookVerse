import { Link } from 'react-router-dom';
import {
  FaBookOpen,
  FaPhoneAlt,
  FaGraduationCap,
  FaCode
} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-section">

          <h3 className="footer-logo">
            <FaBookOpen /> BookVerse
          </h3>

          <p>Your favourite books, just a click away.</p>

          <p>
            Discover, explore and enjoy a collection
            of books for every reader.
          </p>

        </div>

        <div className="footer-section">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/books">Books</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/orders">My Orders</Link>

        </div>

        <div className="footer-section">

          <h3>About the Developer</h3>

          <h4>Deenathayalan R</h4>

          <p>
            <FaGraduationCap />
            B.E. Computer Science and Design
          </p>

          <p>
            <FaCode />
            Aspiring Full Stack Developer
          </p>

          <p>
            <FaPhoneAlt />
            +91 XXXXX XXXXX
          </p>

        </div>

      </div>

      <div className="footer-bottom">
        <p>
          Designed &amp; Developed by
          <strong> Deenathayalan R</strong>
        </p>
      </div>

    </footer>
  );
}

export default Footer;