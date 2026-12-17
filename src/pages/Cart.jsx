import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { getSavedProfile } from "../utils/storage.js";
import { formatPrice } from "../utils/helpers.js";
import CartItem from "../components/CartItem.jsx";

export default function Cart() {
  const { cartLines, cartTotal, changeQty, removeItem, setPrescription, placeOrder } = useCart();

  // delivery address starts as the saved profile address but can be edited for this order
  const [address, setAddress] = useState(() => getSavedProfile().address);
  const [addressError, setAddressError] = useState("");
  const [showRxErrors, setShowRxErrors] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  // true if some prescription item has no choice yet
  const missingRx = cartLines.some((line) => line.needsPrescription && !line.rx);

  function handleCheckout(e) {
    e.preventDefault();

    if (cartLines.length === 0) return; // checkout is blocked for an empty cart

    let hasError = false;

    if (address.trim().length < 10) {
      setAddressError("Enter a full delivery address (at least 10 characters).");
      hasError = true;
    } else {
      setAddressError("");
    }

    if (missingRx) {
      setShowRxErrors(true);
      hasError = true;
    }

    if (hasError) return;

    const order = placeOrder(address.trim());
    setLastOrder(order);
    setShowRxErrors(false);
  }

  return (
    <div className="page-header-wrap">
      <div className="page-header">
        <h1>Your Cart</h1>
        <p>Review your items and place your order.</p>
      </div>

      <section className="section cart-section">
        {lastOrder && (
          <div className="form-success" role="status" style={{ marginBottom: "1.5rem" }}>
            <strong>Order placed: {lastOrder.orderNumber}</strong>
            <br />
            Status: {lastOrder.status}. Total {formatPrice(lastOrder.total)}.{" "}
            <Link to="/profile" className="inline-link">See it in My Profile</Link>
          </div>
        )}

        {cartLines.length === 0 ? (
          !lastOrder && (
            <div className="empty-box">
              <p>Your cart is empty. Add some medicines to checkout.</p>
              <Link to="/medicines" className="btn btn-primary">Browse Medicines</Link>
            </div>
          )
        ) : (
          <>
            <ul className="item-list">
              {cartLines.map((line) => (
                <CartItem
                  key={line.id}
                  line={line}
                  onChangeQty={changeQty}
                  onRemove={removeItem}
                  onPrescription={setPrescription}
                  showRxError={showRxErrors}
                />
              ))}
            </ul>

            <form className="card checkout-box" onSubmit={handleCheckout} noValidate>
              <h3>Checkout</h3>
              <p>Subtotal: {formatPrice(cartTotal)}</p>
              <p>Delivery: Free</p>
              <p><strong>Total: {formatPrice(cartTotal)}</strong></p>

              <div className="form">
                <label>
                  Delivery address
                  <textarea
                    rows="3"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                  {addressError && <span className="field-error" role="alert">{addressError}</span>}
                </label>
              </div>

              {showRxErrors && missingRx && (
                <p className="form-error" role="alert">
                  Choose a prescription option for each prescription item above.
                </p>
              )}

              <button type="submit" className="btn btn-primary">Place Order</button>
            </form>
          </>
        )}

        {lastOrder && cartLines.length === 0 && (
          <p className="center-text">
            <Link to="/medicines" className="btn btn-outline">Continue Shopping</Link>
          </p>
        )}
      </section>
    </div>
  );
}
