import { render, screen, fireEvent } from "@testing-library/react";
import App, { initializeTimes, updateTimes } from "./App";

test("renders Little Lemon heading and reservation form", () => {
  render(<App />);
  const heading = screen.getByRole("heading", { name: /Reserve a Table/i });
  expect(heading).toBeInTheDocument();
});

test("initializeTimes returns a non-empty array of times", () => {
  const times = initializeTimes();
  expect(Array.isArray(times)).toBe(true);
  expect(times.length).toBeGreaterThan(0);
});

test("updateTimes returns updated times when given UPDATE_TIMES action", () => {
  const initialState = ["17:00", "18:00"];
  const updatedState = updateTimes(initialState, {
    type: "UPDATE_TIMES",
    date: new Date("2026-12-20"),
  });
  expect(Array.isArray(updatedState)).toBe(true);
  expect(updatedState.length).toBeGreaterThan(0);
});

test("submits valid booking form and shows confirmation message", () => {
  render(<App />);

  const nameInput = screen.getByLabelText(/Full Name/i);
  const emailInput = screen.getByLabelText(/Email Address/i);
  const submitButton = screen.getByRole("button", {
    name: /On Click/i,
  });

  // Submit button is disabled initially when required fields are empty
  expect(submitButton).toBeDisabled();

  fireEvent.change(nameInput, { target: { value: "Yosef Yonas" } });
  fireEvent.change(emailInput, { target: { value: "yosef@example.com" } });

  expect(submitButton).not.toBeDisabled();
  fireEvent.click(submitButton);

  expect(screen.getByText(/Booking Confirmed!/i)).toBeInTheDocument();
  expect(screen.getByText(/Yosef Yonas/i)).toBeInTheDocument();
});