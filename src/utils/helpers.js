// Small helper functions used in many places.

// Today's date as "YYYY-MM-DD" in the user's local time zone.
export function todayISO() {
  return new Date().toLocaleDateString("en-CA");
}

// Add some days to today and return "YYYY-MM-DD".
export function addDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString("en-CA");
}

// "2026-09-10" -> "10 Sep 2026"
export function formatDate(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatPrice(amount) {
  return "₹" + amount;
}

// Sort any list that has a `date` field, newest first.
export function sortNewestFirst(list) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}
