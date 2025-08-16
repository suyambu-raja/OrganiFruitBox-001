import { LuTwitter } from "react-icons/lu";
import { FaInstagram } from "react-icons/fa6";
import { FiFacebook } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { IoMailOutline } from "react-icons/io5";
import { BsTelephoneOutbound } from "react-icons/bs";
import "./footer.css";
import { Link } from 'react-scroll'
import organicFruitImg from '../../assets/Gemini_Generated_Image_6kroe16kroe16kro[1].png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo & Description */}
        <div className="footer-col footer-logo-col">
          <h3 className="footer-logo"> <img src={organicFruitImg} alt="Logo" className="footer-logo-img"/> ORGANIC FRUIT BOX</h3>
          <p>
            Fresh, organic fruits and salads delivered to your doorstep.
            Healthy living made simple.
          </p>
          <div className="social-icons">
            <a href="#"><FiFacebook /></a>
            <a href="https://www.instagram.com/organic_fruitbox?utm_source=qr&igsh=ZWs2YjhvOG96czEx"><FaInstagram /></a>
            <a href="#"><LuTwitter /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <Link to="home" className="footer-link" smooth={true} duration={500} offset={-50}><li>Home</li></Link>
            <Link to="priceBox" className="footer-link" smooth={true} duration={500} offset={-100}><li>Subscription Plans</li></Link>
            <Link to="mission" className="footer-link" smooth={true} duration={500} offset={-120}><li>About Us</li></Link>
            <Link to="contact" className="footer-link" smooth={true} duration={500} offset={-50}><li>Contact</li></Link>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Delivery Info</a></li>
            <li><a href="#">Return Policy</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col footer-cont">
          <h4>Contact Info</h4>
          <p><BsTelephoneOutbound /> +1 (555) 123-4567</p>
          <p><IoMailOutline /> hello@organicfruitbox.com</p>
          <p><HiOutlineLocationMarker /> 123 Organic Street, Fresh City</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Organic Fruit Box. All rights reserved. Made with ❤️ for healthy living.</p>
      </div>
    </footer>
  );
}
