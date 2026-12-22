import { Link } from "react-router-dom";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="hero-content">
          <p className="hero-eyebrow">WELCOME TO PYNEXIA STORE</p>

          <h1 className="hero-title">Technology that moves with you.</h1>

          <p className="hero-description">
            Discover the latest technology and accessories designed to make your
            everyday life better.
          </p>

          <Link to="/#products" className="btn hero-button">
            Explore products
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
