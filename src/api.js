// Simulated API functions matching the Little Lemon Capstone specification

// Generates available booking time slots based on the selected date
const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
};

export function fetchAPI(date) {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) {
      result.push(i + ":00");
    }
    if (random() < 0.5) {
      result.push(i + ":30");
    }
  }
  return result.length > 0 ? result : ["17:00", "18:30", "20:00"];
}

// Simulates submitting the booking form data to a backend server
export function submitAPI(formData) {
  return Boolean(formData);
}