// localStorage helpers. This is browser storage, NOT a backend or database,
// and it is not secure. Only sample (fake) data should be saved here.
import { defaultProfile } from "../data.js";

export const KEYS = {
  profile: "healthverse_profile",
  cart: "healthverse_cart",
  orders: "healthverse_orders",
  appointments: "healthverse_appointments",
};

// Read a value. If nothing is saved or the JSON is broken, return the fallback.
export function loadFromStorage(key, fallback) {
  try {
    const text = localStorage.getItem(key);
    if (text === null) return fallback;
    return JSON.parse(text);
  } catch (error) {
    return fallback;
  }
}

// Save a value. Returns false if the browser refuses (e.g. storage is full).
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

// Saved profile merged over the defaults, so missing fields never crash a page.
export function getSavedProfile() {
  const saved = loadFromStorage(KEYS.profile, null);
  const isObject = saved !== null && typeof saved === "object" && !Array.isArray(saved);
  return isObject ? { ...defaultProfile, ...saved } : defaultProfile;
}

// Appointments the user booked through the booking form.
export function getSavedAppointments() {
  const saved = loadFromStorage(KEYS.appointments, []);
  return Array.isArray(saved) ? saved : [];
}
