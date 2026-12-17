import { createContext, useContext, useEffect, useState } from "react";
import { findMedicine, prescriptions } from "../data.js";
import { KEYS, loadFromStorage, saveToStorage } from "../utils/storage.js";

// Context shares the cart and the order history with the Navbar, the
// Medicines page, the Cart page and the Profile page without passing props.
const CartContext = createContext(null);

// Read the saved cart. Anything broken or outdated is thrown away.
// Only { id, qty, rx } is stored; name and price are looked up from data.js.
function loadCart() {
  const saved = loadFromStorage(KEYS.cart, []);
  if (!Array.isArray(saved)) return [];

  return saved
    .filter((item) => item && findMedicine(item.id) && Number.isInteger(item.qty) && item.qty >= 1)
    .map((item) => ({
      id: item.id,
      qty: item.qty,
      rx: typeof item.rx === "string" ? item.rx : "",
    }));
}

function loadOrders() {
  const saved = loadFromStorage(KEYS.orders, []);
  return Array.isArray(saved) ? saved : [];
}

// "" = not chosen yet, "need" = user will provide one, otherwise a prescription id
function describePrescription(rx) {
  if (rx === "need") return "Prescription to be provided (not reviewed)";
  if (prescriptions.some((p) => p.id === rx)) return `${rx} selected (not reviewed)`;
  return "Prescription not chosen";
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);
  const [orders, setOrders] = useState(loadOrders);

  // save to localStorage whenever the cart or orders change
  useEffect(() => {
    saveToStorage(KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    saveToStorage(KEYS.orders, orders);
  }, [orders]);

  // cart lines with full product details, ready to display
  const cartLines = cart.map((item) => ({ ...findMedicine(item.id), qty: item.qty, rx: item.rx }));
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartLines.reduce((sum, line) => sum + line.price * line.qty, 0);

  function addToCart(id) {
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      changeQty(id, 1);
    } else {
      setCart([...cart, { id, qty: 1, rx: "" }]);
    }
  }

  // change = +1 or -1. The quantity never goes below 1.
  function changeQty(id, change) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + change) } : item
      )
    );
  }

  function removeItem(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function setPrescription(id, rx) {
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, rx } : item)));
  }

  // Creates a DEMO order (nothing is sent anywhere) and empties the cart.
  function placeOrder(address) {
    if (cartLines.length === 0) return null;

    const needsRx = cartLines.some((line) => line.needsPrescription);
    const order = {
      orderNumber: "HV-" + String(Date.now()).slice(-7),
      date: new Date().toLocaleDateString("en-CA"),
      items: cartLines.map((line) => ({
        id: line.id,
        name: line.name,
        packSize: line.packSize,
        qty: line.qty,
        price: line.price,
        rxNote: line.needsPrescription ? describePrescription(line.rx) : "",
      })),
      total: cartTotal,
      address,
      // Never "approved": no one reviews prescriptions in this demo.
      status: needsRx ? "Prescription Pending" : "Placed (Demo)",
    };

    setOrders([order, ...orders]); // newest first
    setCart([]);
    return order;
  }

  const value = {
    cartLines,
    cartCount,
    cartTotal,
    orders,
    addToCart,
    changeQty,
    removeItem,
    setPrescription,
    placeOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// shortcut hook so components can write: const { cartCount } = useCart();
export function useCart() {
  return useContext(CartContext);
}
