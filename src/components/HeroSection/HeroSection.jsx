import { Link } from "react-router-dom";
import "./HeroSection.css";

const baseUrl = import.meta.env.BASE_URL;

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <picture className="hero-background" aria-hidden="true">
        <source
          media="(max-width: 767.98px)"
          srcSet={`${baseUrl}images/hero-section/hero-mobile.webp`}
        />
        <img
          src={`${baseUrl}images/hero-section/hero-desktop.webp`}
          alt=""
        />
      </picture>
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
