import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./BookTable.css";

function BookTable() {
  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    requests: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setBooking((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (booking.date < minDate) {
      setError("Please select today or a future date.");
      return;
    }

    try {
      // Connect this URL to your backend API.
      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(booking),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed.");
      }

      setMessage(
        data.message ||
          "Your booking request was submitted successfully!"
      );

      setBooking({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        occasion: "",
        requests: "",
      });
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Please start your backend and try again."
          : err.message || "Something went wrong."
      );
    }
  };

  return (
    <div className="booking-page">
      {/* Header */}
      <header className="booking-header">
        <Link to="/" className="booking-logo">
          Taste<span>House</span>
        </Link>

        <nav className="booking-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/book-table" className="active">
            Book a Table
          </Link>
        </nav>
      </header>

      {/* Booking Hero */}
      <section className="booking-hero">
        <p>WELCOME TO TASTEHOUSE</p>
        <h1>Reserve Your Table</h1>
        <span>
          Good food, great company, and a table waiting for you.
        </span>
      </section>

      {/* Booking Content */}
      <section className="booking-content">
        <div className="booking-info">
          <p className="booking-label">MAKE A RESERVATION</p>

          <h2>Your Perfect Dining Experience Starts Here</h2>

          <p>
            Complete the form to request your restaurant
            reservation. Our team can confirm availability
            and help arrange your visit.
          </p>

          <div className="booking-detail">
            <span>🕒</span>
            <div>
              <h3>Opening Hours</h3>
              <p>Monday – Sunday: 11:00 AM – 10:00 PM</p>
            </div>
          </div>

          <div className="booking-detail">
            <span>📅</span>
            <div>
              <h3>Easy Reservations</h3>
              <p>Choose your preferred date and dining time.</p>
            </div>
          </div>

          <div className="booking-detail">
            <span>🪑</span>
            <div>
              <h3>Comfortable Seating</h3>
              <p>Select the number of guests for your visit.</p>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="booking-form-card">
          <h2>Book Your Table</h2>
          <p>Enter your details below.</p>

          {message && (
            <div className="booking-success" role="status">
              {message}
            </div>
          )}

          {error && (
            <div className="booking-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="booking-form-grid">
              <div className="booking-field">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={booking.name}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>

              <div className="booking-field">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={booking.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="booking-field">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={booking.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit phone number"
                  maxLength={10}
                  required
                />
              </div>

              <div className="booking-field">
                <label htmlFor="guests">Number of Guests *</label>
                <select
                  id="guests"
                  name="guests"
                  value={booking.guests}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                    (number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? "Guest" : "Guests"}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="booking-field">
                <label htmlFor="date">Booking Date *</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={minDate}
                  value={booking.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="booking-field">
                <label htmlFor="time">Booking Time *</label>
                <select
                  id="time"
                  name="time"
                  value={booking.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a time</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>

              <div className="booking-field full-width">
                <label htmlFor="occasion">Special Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={booking.occasion}
                  onChange={handleChange}
                >
                  <option value="">None</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Family Dinner">Family Dinner</option>
                  <option value="Business Meeting">
                    Business Meeting
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="booking-field full-width">
                <label htmlFor="requests">
                  Special Requests
                </label>
                <textarea
                  id="requests"
                  name="requests"
                  placeholder="Any seating preferences or special requests?"
                  value={booking.requests}
                  onChange={handleChange}
                  rows="3"
                  maxLength={500}
                />
              </div>
            </div>

            <button type="submit" className="booking-submit-btn">
              Confirm Booking Request →
            </button>

            <p className="booking-note">
              Your reservation is subject to table availability
              and confirmation by the restaurant.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="booking-footer">
        <h2>TasteHouse</h2>
        <p>Good food. Good friends. Great memories.</p>

        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/menu">Menu</Link>
        </div>

        <p>
          © {new Date().getFullYear()} TasteHouse.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default BookTable;