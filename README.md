# Little Lemon Table Booking Web Application

A responsive, accessible React web application built for the **Meta Front-End Developer Capstone** project. Users can select a date, dynamically view available reservation times, specify the number of guests and occasion, and submit a validated table booking.

## Features
- **Semantic HTML5 Structure:** Built with `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>`.
- **Accessible Form Controls:** Proper `<label>` associations, ARIA attributes, and live status announcements.
- **Client-Side Validation & Edge Cases:** Real-time validation for name, email, past dates, and guest limits (`1–10`) with clear error messages.
- **Dynamic Time Slots:** Available times update based on the chosen date via `useReducer` and `fetchAPI`.
- **Unit Tests:** Automated component and reducer tests using Jest and React Testing Library.

## Setup and Running Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-github-repository-url>
   cd little-lemon-booking