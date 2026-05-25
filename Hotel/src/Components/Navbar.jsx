import "./Navbar.css";
import logo from "../assets/logo.jpg";

export default function Navbar() {
    return (
        <div className="navbar-container">
            {/* 1. Brand Logo */}
            <div className="logo-container">
                <img src={logo} alt="Dire Dawa Ras Hotel Logo" />
            </div>

            {/* 2. Hotel Title */}
            <div className="nav-title">
                <h1>
                    DIREDAWA RAS HOTEL
                    <br />
                    <i>Comfort and hospitality in Dire Dawa</i>
                </h1>
            </div>

            {/* 3. Navigation Links */}
            <nav className="nav-links">
                <a href="/">Home</a>
                <a href="/rooms">Rooms</a>
                <a href="/about">About Us</a>
                <a href="/services">Services</a>
                <a href="/gallery">Gallery</a> {/* Swapped /login to /gallery */}
                <a href="/offers">Offers</a>
                <a href="/contact-us">Contact Us</a>
                <a href="tel:+251912334">Call Us</a>
                <a href="/book-now">
                <button>Book Now</button>
                </a>
            </nav> 
        </div>
    );
}