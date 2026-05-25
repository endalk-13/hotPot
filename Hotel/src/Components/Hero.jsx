import "./Hero.css";
import hero from "../assets/hotel.jpg";

export default function Hero() {
    return (
        <section className="hero">
            <img src={hero} alt="Hotel Background" className="hero-photo" />
            <div className="hero-overlay"></div>
            

            <div className="hero-content">
                <span className="hero-wel">Welcome to</span>
                <h1 className="hero-header">Dire Dawa Ras Hotel</h1>
                
                <p className="hero-text">
                    Experience comfort, elegance, and exceptional hospitality in the heart of Dire Dawa.
                </p>

                <hr className="hero-divider" />

                <div className="hero-buttons">
                    <button className="btn-primary">Book Now </button>
                    <a href="#" className="btn-secondary">Watch Video</a>
                </div>
            </div>
        </section>
    );
}