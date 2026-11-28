import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  const services = [
    {
      icon: "🍽️",
      title: "Quality Food",
      description:
        "We focus on delicious meals made with fresh ingredients.",
    },
    {
      icon: "📅",
      title: "Online Table Booking",
      description:
        "Customers can reserve tables online without waiting in queues.",
    },
    {
      icon: "🪑",
      title: "Table Management",
      description:
        "We help manage table availability and reservation schedules.",
    },
    {
      icon: "💖",
      title: "Customer Satisfaction",
      description:
        "We aim to provide friendly service and a comfortable dining experience.",
    },
  ];

  return (
    <div className="about-page">
      {/* Header */}
      <header className="about-header">
        <Link to="/" className="about-logo">
          Taste<span>House</span>
        </Link>

        <nav className="about-nav">
          <Link to="/">Home</Link>
          <Link to="/about" className="active">
            About
          </Link>
          <Link to="/menu">Menu</Link>
          <Link to="/book-table">Book a Table</Link>
        </nav>

        <Link to="/book-table" className="about-book-btn">
          Reserve Now
        </Link>
      </header>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-label">GET TO KNOW US</p>

          <h1>
            About <span>TasteHouse</span>
          </h1>

          <p>
            Welcome to TasteHouse, a restaurant management
            and table booking platform designed to make
            dining simple, convenient, and enjoyable.
          </p>

          <Link to="/book-table" className="about-primary-btn">
            Book Your Table
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85"
            alt="Beautiful restaurant dining experience"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85"
            alt="Restaurant interior"
          />
        </div>

        <div className="story-content">
          <p className="about-label">OUR STORY</p>

          <h2>Making Restaurant Reservations Easier</h2>

          <p>
            TasteHouse is designed to connect customers
            with a convenient restaurant booking experience.
            Customers can explore the restaurant, select
            their preferred date and time, and request a table.
          </p>

          <p>
            The system also helps restaurant administrators
            organize reservations, monitor table availability,
            and manage booking information in one place.
          </p>

          <Link to="/book-table" className="about-primary-btn">
            Reserve a Table
          </Link>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="section-title">
          <p className="about-label">OUR PURPOSE</p>
          <h2>Mission & Vision</h2>
        </div>

        <div className="mission-grid">
          <article className="mission-card">
            <div className="mission-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To simplify restaurant reservations and help
              restaurant staff manage bookings efficiently
              through an easy-to-use digital platform.
            </p>
          </article>

          <article className="mission-card">
            <div className="mission-icon">🌟</div>
            <h3>Our Vision</h3>
            <p>
              To create a reliable and user-friendly restaurant
              management system that improves the dining
              experience for customers and restaurant staff.
            </p>
          </article>
        </div>
      </section>

      {/* Services */}
      <section className="about-services">
        <div className="section-title">
          <p className="about-label">WHAT WE OFFER</p>
          <h2>Our Main Services</h2>
          <p>
            Features that make restaurant management simpler.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <h2>Ready for a Great Dining Experience?</h2>
        <p>
          Visit TasteHouse and reserve your table with ease.
        </p>

        <Link to="/book-table" className="about-cta-btn">
          Book a Table →
        </Link>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h2>
          Taste<span>House</span>
        </h2>

        <p>
          Making every dining experience special.
        </p>

        <div className="about-footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/book-table">Reservations</Link>
        </div>

        <p className="about-copyright">
          © {new Date().getFullYear()} TasteHouse.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default About;