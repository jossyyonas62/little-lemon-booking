import React, { useReducer, useState } from "react";
import BookingForm from "./BookingForm";
import { fetchAPI, submitAPI } from "./api";
import "./App.css";

// Initializes available booking times for today's date
export function initializeTimes() {
  return fetchAPI(new Date());
}

// Updates available times whenever a new date is selected
export function updateTimes(state, action) {
  switch (action.type) {
    case "UPDATE_TIMES":
      return fetchAPI(action.date);
    default:
      return state;
  }
}

function App() {
  const [availableTimes, dispatchTimes] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const submitForm = (formData) => {
    const success = submitAPI(formData);
    if (success) {
      setConfirmedBooking(formData);
    }
  };

  return (
    <div className="app-container">
      {/* Semantic Header & Navigation */}
      <header className="site-header">
        <div className="header-inner">
          <div className="brand" aria-label="Little Lemon Home">
            <span className="brand-icon" aria-hidden="true">🍋</span>
            <span className="brand-name">LITTLE LEMON</span>
          </div>
          <nav aria-label="Primary Navigation">
            <ul className="nav-list">
              <li><a href="#hero">Home</a></li>
              <li><a href="#booking">Reservations</a></li>
              <li><a href="#about">About</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Semantic Main Content */}
      <main>
        {/* Hero Section */}
        <section id="hero" className="hero-section">
          <div className="hero-content">
            <h1>Little Lemon</h1>
            <p className="hero-location">Chicago</p>
            <p className="hero-description">
              We are a family-owned Mediterranean restaurant focused on
              traditional recipes served with a modern twist.
            </p>
            <a href="#booking" className="cta-button">
              Book a Table
            </a>
          </div>
        </section>

        {/* Booking Section */}
        <section id="booking" className="booking-section" aria-label="Table Booking Section">
          {confirmedBooking ? (
            <div className="confirmation-card" role="status" aria-live="polite">
              <h2>Booking Confirmed!</h2>
              <p>
                Thank you, <strong>{confirmedBooking.name}</strong>. Your table
                has been reserved.
              </p>
              <ul className="confirmation-details">
                <li><strong>Date:</strong> {confirmedBooking.date}</li>
                <li><strong>Time:</strong> {confirmedBooking.time}</li>
                <li><strong>Guests:</strong> {confirmedBooking.guests}</li>
                <li><strong>Occasion:</strong> {confirmedBooking.occasion}</li>
                <li><strong>Confirmation sent to:</strong> {confirmedBooking.email}</li>
              </ul>
              <button
                type="button"
                className="submit-btn"
                onClick={() => setConfirmedBooking(null)}
              >
                Make Another Reservation
              </button>
            </div>
          ) : (
            <BookingForm
              availableTimes={availableTimes}
              dispatchTimes={dispatchTimes}
              submitForm={submitForm}
            />
          )}
        </section>

        {/* About Section */}
        <section id="about" className="about-section">
          <h2>About Little Lemon</h2>
          <p>
            Founded by brothers Mario and Adrian, Little Lemon brings authentic
            Mediterranean flavors, fresh seasonal ingredients, and warm
            hospitality to every table.
          </p>
        </section>
      </main>

      {/* Semantic Footer */}
      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;