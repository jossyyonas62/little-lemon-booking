import React, { useState } from "react";

function BookingForm({ availableTimes, dispatchTimes, submitForm }) {
  // Get today's date in YYYY-MM-DD format for minimum date validation
  const today = new Date().toISOString().split("T")[0];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(today);
  const [time, setTime] = useState(availableTimes[0] || "17:00");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Birthday");
  const [touched, setTouched] = useState({});

  // Client-side validation rules and clear error messages
  const errors = {};
  if (!name.trim()) {
    errors.name = "Please enter your full name.";
  } else if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters long.";
  }

  if (!email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!date) {
    errors.date = "Please choose a reservation date.";
  } else if (date < today) {
    errors.date = "Reservation date cannot be in the past.";
  }

  if (!time) {
    errors.time = "Please select an available time slot.";
  }

  const guestCount = Number(guests);
  if (!guestCount || guestCount < 1 || guestCount > 10) {
    errors.guests = "Number of guests must be between 1 and 10.";
  }

  const isFormValid = Object.keys(errors).length === 0;

  // Update available times whenever the user picks a new date
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    if (selectedDate) {
      dispatchTimes({ type: "UPDATE_TIMES", date: new Date(selectedDate) });
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      date: true,
      time: true,
      guests: true,
    });

    if (!isFormValid) return;

    submitForm({
      name: name.trim(),
      email: email.trim(),
      date,
      time,
      guests: guestCount,
      occasion,
    });
  };

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Table Reservation Form"
      noValidate
    >
      <h2>Reserve a Table</h2>
      <p className="form-subtitle">
        Fill in your details below to book your table at Little Lemon Chicago.
      </p>

      {/* Customer Name */}
      <div className="form-group">
        <label htmlFor="customer-name">Full Name *</label>
        <input
          id="customer-name"
          name="name"
          type="text"
          placeholder="e.g., Yosef Yonas"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => handleBlur("name")}
          aria-required="true"
          aria-invalid={Boolean(touched.name && errors.name)}
          required
        />
        {touched.name && errors.name && (
          <span className="error-message" role="alert">
            {errors.name}
          </span>
        )}
      </div>

      {/* Customer Email */}
      <div className="form-group">
        <label htmlFor="customer-email">Email Address *</label>
        <input
          id="customer-email"
          name="email"
          type="email"
          placeholder="e.g., yosef@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => handleBlur("email")}
          aria-required="true"
          aria-invalid={Boolean(touched.email && errors.email)}
          required
        />
        {touched.email && errors.email && (
          <span className="error-message" role="alert">
            {errors.email}
          </span>
        )}
      </div>

      {/* Reservation Date */}
      <div className="form-group">
        <label htmlFor="res-date">Choose Date *</label>
        <input
          id="res-date"
          name="date"
          type="date"
          min={today}
          value={date}
          onChange={handleDateChange}
          onBlur={() => handleBlur("date")}
          aria-required="true"
          aria-invalid={Boolean(touched.date && errors.date)}
          required
        />
        {touched.date && errors.date && (
          <span className="error-message" role="alert">
            {errors.date}
          </span>
        )}
      </div>

      {/* Reservation Time */}
      <div className="form-group">
        <label htmlFor="res-time">Choose Time *</label>
        <select
          id="res-time"
          name="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          onBlur={() => handleBlur("time")}
          aria-required="true"
          required
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {touched.time && errors.time && (
          <span className="error-message" role="alert">
            {errors.time}
          </span>
        )}
      </div>

      {/* Number of Guests */}
      <div className="form-group">
        <label htmlFor="guests">Number of Guests (1–10) *</label>
        <input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          onBlur={() => handleBlur("guests")}
          aria-required="true"
          aria-invalid={Boolean(touched.guests && errors.guests)}
          required
        />
        {touched.guests && errors.guests && (
          <span className="error-message" role="alert">
            {errors.guests}
          </span>
        )}
      </div>

      {/* Occasion */}
      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          aria-label="Occasion"
        >
          <option value="Casual Dining">Casual Dining</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Business Dinner">Business Dinner</option>
        </select>
      </div>

      <button
        type="submit"
        className="submit-btn"
        disabled={!isFormValid}
        aria-label="On Click"
      >
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;