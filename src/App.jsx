import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import DoctorsPage from "./pages/DoctorsPage.jsx";
import DoctorProfile from "./pages/DoctorProfile.jsx";
import BookAppointment from "./pages/BookAppointment.jsx";
import Profile from "./pages/Profile.jsx";
import Medicines from "./pages/Medicines.jsx";
import Cart from "./pages/Cart.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import ReactSyllabusLab from "./pages/ReactSyllabusLab.jsx";

// Scrolls back to the top whenever the page (URL) changes.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      {/* CartProvider makes the cart and orders available to every page */}
      <CartProvider>
        <div className="app">
          <ScrollToTop />
          <Navbar />

          {/* Routes swaps out only this part of the page based on the URL —
              Navbar and Footer stay the same across every page. */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/doctors/:id" element={<DoctorProfile />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/medicines" element={<Medicines />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/react-lab" element={<ReactSyllabusLab />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
