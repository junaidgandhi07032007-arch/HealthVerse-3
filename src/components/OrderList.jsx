import { Link } from "react-router-dom";
import { formatDate, formatPrice } from "../utils/helpers.js";

// Shows the demo medicine orders saved in this browser.
export default function OrderList({ orders }) {
  if (orders.length === 0) {
    return (
      <div className="empty-box">
        <p>You have no medicine orders yet.</p>
        <Link to="/medicines" className="btn btn-primary">Browse Medicines</Link>
      </div>
    );
  }

  return (
    <ul className="item-list">
      {orders.map((order) => (
        <li key={order.orderNumber} className="card">
          <div className="item-row">
            <div>
              <strong>{order.orderNumber}</strong>
              <p className="muted">{formatDate(order.date)}</p>
            </div>
            <span className={order.status === "Prescription Pending" ? "badge badge-warn" : "badge"}>
              {order.status}
            </span>
          </div>

          <ul className="order-items">
            {order.items.map((item) => (
              <li key={item.id}>
                {item.name} ({item.packSize}) × {item.qty} — {formatPrice(item.price * item.qty)}
                {item.rxNote && <span className="muted"> · {item.rxNote}</span>}
              </li>
            ))}
          </ul>

          <p><strong>Total: {formatPrice(order.total)}</strong></p>
          <p className="muted">Deliver to: {order.address}</p>
        </li>
      ))}
    </ul>
  );
}
