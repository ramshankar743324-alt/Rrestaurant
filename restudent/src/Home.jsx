import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const dishes = [
    {
      name: "Margherita Pizza",
      price: "₹299",
      image:
        "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Creamy Pasta",
      price: "₹249",
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Fresh Burger",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="home-page">
      {/* Navbar */}
      <header className="home-header">
        <Link to="/" className="home-logo">
          Taste<span>House</span>
        </Link>

        <nav className="home-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/book-table">Book a Table</Link>
        </nav>

        <Link to="/book-table" className="nav-book-btn">
          Reserve Now
        </Link>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-tagline">
            WELCOME TO TASTEHOUSE
          </p>

          <h1>
            Delicious Food,
            <br />
            Beautiful <span>Moments.</span>
          </h1>

          <p className="hero-description">
            Enjoy delicious meals, a welcoming atmosphere,
            and unforgettable dining experiences with us.
            Reserve your perfect table in just a few clicks.
          </p>

          <div className="hero-buttons">
            <Link to="/book-table" className="primary-btn">
              Book Your Table
            </Link>

            <Link to="/menu" className="secondary-btn">
              Explore Menu
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>20+</h3>
              <p>Food Items</p>
            </div>
            <div>
              <h3>10+</h3>
              <p>Tables</p>
            </div>
            <div>
              <h3>4.8★</h3>
              <p>Customer Rating</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85"
            alt="TasteHouse restaurant dining area"
          />
          <div className="image-badge">
            <span>🍽️</span>
            <div>
              <strong>Great Food, Great Mood</strong>
              <p>Your table is waiting!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-heading">
          <p>WHY CHOOSE US</p>
          <h2>A Better Dining Experience</h2>
        </div>

        <div className="features-grid">
          <article className="feature-card">
            <span>📅</span>
            <h3>Easy Booking</h3>
            <p>Reserve your table online in just a few steps.</p>
          </article>

          <article className="feature-card">
            <span>🍕</span>
            <h3>Delicious Food</h3>
            <p>Discover tasty dishes prepared with care.</p>
          </article>

          <article className="feature-card">
            <span>🪑</span>
            <h3>Table Availability</h3>
            <p>Choose a suitable date, time, and party size.</p>
          </article>

          <article className="feature-card">
            <span>⭐</span>
            <h3>Great Service</h3>
            <p>Enjoy a comfortable and memorable visit.</p>
          </article>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="popular-section">
        <div className="section-heading">
          <p>OUR SPECIALITIES</p>
          <h2>Popular Dishes</h2>
          <span>Some delicious choices from our menu.</span>
        </div>

        <div className="dishes-grid">
          {dishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <img src={dish.image} alt={dish.name} />

              <div className="dish-details">
                <h3>{dish.name}</h3>
                <p>Fresh, tasty, and made with care.</p>
                <div className="dish-bottom">
                  <strong>{dish.price}</strong>
                  <Link to="/book-table">Visit Us →</Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="menu-button-wrapper">
          <Link to="/menu" className="primary-btn">
            View Full Menu
          </Link>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="booking-section">
        <div>
          <p>YOUR NEXT DINING EXPERIENCE</p>
          <h2>Good Food. Good Friends. Great Memories.</h2>
          <span>
            Plan your visit today and let us take care of the rest.
          </span>
        </div>

        <Link to="/book-table" className="booking-cta-btn">
          Reserve Your Table →
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>TasteHouse</h2>
        <p>
          Delicious food and memorable dining experiences.
        </p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/book-table">Reservations</Link>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} TasteHouse.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;