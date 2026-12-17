# HealthVerse — Smart Hospital Management (React + Vite)

A hospital website built with React 18, Vite, React Router v6, plain CSS and
`lucide-react`. It is a **frontend college-project demo**: there is no backend,
no login and no database.

## Features

- **Doctors** — photo on every card (initials circle if the image fails),
  **View Profile** page (`/doctors/:id`) with qualifications, fee, availability
  and bio, and a **Book** button that pre-selects the doctor in the booking form.
- **Book Appointment** — now saves the request in this browser so it shows up
  under *Upcoming Appointments* in My Profile.
- **My Profile** (`/profile`) — tabs: Overview, My Details (editable form with
  validation), Upcoming / Past Appointments, Recent Check-up (with a sample trend
  table), Health Records (with a **View Details** popup), Prescriptions and
  Medicine Orders. Lists are shown newest first.
- **Medicines** (`/medicines`) — search (with Search button), category filter,
  price sorting, Reset, and Add to Cart. Prescription products are clearly marked.
- **Cart** (`/cart`) — change quantity (never below 1), remove items, totals,
  prescription choice for prescription items, and a simulated checkout with an
  editable delivery address.
- Orders get an order number and a status: `Placed (Demo)`, or
  `Prescription Pending` if any prescription item is in the order. Nothing is
  ever marked "approved".

## Project structure

```
src/
  App.jsx                 routes + CartProvider
  data.js                 doctors, demo records, prescriptions, medicines
  utils/storage.js        safe localStorage helpers (try/catch + defaults)
  utils/helpers.js        date and price helpers
  context/CartContext.jsx cart + orders shared by Navbar, Medicines, Cart, Profile
  components/             Navbar, Doctors, DoctorPhoto, Modal, ProfileForm,
                          AppointmentForm, MedicineCard, CartItem, ...
  pages/                  Home, DoctorsPage, DoctorProfile, BookAppointment,
                          Profile, Medicines, Cart, About, Contact, NotFound
```

React ideas used: `useState`, `useEffect` (only for saving to localStorage, Modal
keyboard handling and scroll-to-top), props, `.map()`, conditional rendering,
controlled forms, React Router (`useParams`, `useSearchParams`) and Context API.

## How to run

```bash
npm install
npm run dev        # development
npm run build      # production build (output in dist/)
npm run preview    # serve the production build
```

No environment variables are needed. To deploy, upload the `dist/` folder to any
static host (Netlify, Vercel, GitHub Pages). Because the app uses
`BrowserRouter`, the host must redirect unknown paths to `index.html`.

## Demo limitations (please read)

- All doctors, patient records, prescriptions, medicines, prices and stock are
  **made-up sample data**. Doctors are not real people or linked to a real hospital.
- Profile, cart, orders and booked appointments are saved in `localStorage`.
  This is **not secure** and not shared between devices. Do not enter real
  health information. There is no login, so records are not separated by user.
- Checkout is **simulated**: no payment, no shipping, no pharmacist or
  prescription review.
- Doctor photos are loaded from `randomuser.me` (stock portraits). If you are
  offline, initials are shown instead.
- Nothing here diagnoses or recommends treatment, medicines or doses.
- A real product would need a protected backend, proper authentication and
  authorization, secure storage, a privacy/security review, and a licensed
  pharmacy with real prescription verification.

## Manual test checklist

1. **Doctors** — every card has a photo (or initials). Click *View Profile*, then
   *Book Appointment*: the department and doctor are pre-selected. Pick a date,
   confirm.
2. **Profile** — *My Details*: clear the email and save to see an error; fix it,
   save, refresh: values remain. *Upcoming Appointments* shows the booking.
3. **Records** — *Recent Check-up* shows the latest date and a trend table;
   *Health Records* is newest first; *View Details* opens a popup (Esc closes it).
4. **Medicines** — search "vitamin", filter a category, sort by price, press Reset.
5. **Cart** — add items, use +/−, remove one, check the totals. Open `/cart` with
   an empty cart: checkout is not available.
6. **Checkout** — add *Amoxicillin Capsules*; try to place the order without
   choosing a prescription option (blocked). Choose one, edit the address, place
   the order: status is `Prescription Pending`.
7. **Orders** — My Profile → *Medicine Orders* shows the order; refresh and it stays.
8. Resize to phone width (about 375px) and check every page; visit `/nope` to see
   the not-found page.
