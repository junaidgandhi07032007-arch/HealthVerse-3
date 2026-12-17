import { Minus, Plus, Trash2 } from "lucide-react";
import { prescriptions } from "../data.js";
import { formatDate, formatPrice } from "../utils/helpers.js";

// One row in the cart: quantity buttons, remove button and (for
// prescription products) a prescription choice.
export default function CartItem({ line, onChangeQty, onRemove, onPrescription, showRxError }) {
  return (
    <li className="card cart-item">
      <div className="cart-item-main">
        <div>
          <strong>{line.name}</strong>
          <p className="muted">Pack: {line.packSize} · {formatPrice(line.price)} each</p>
        </div>

        <div className="qty-controls">
          <button
            className="icon-button"
            onClick={() => onChangeQty(line.id, -1)}
            disabled={line.qty <= 1}
            aria-label={`Decrease quantity of ${line.name}`}
          >
            <Minus size={16} />
          </button>
          <span aria-live="polite">{line.qty}</span>
          <button
            className="icon-button"
            onClick={() => onChangeQty(line.id, 1)}
            aria-label={`Increase quantity of ${line.name}`}
          >
            <Plus size={16} />
          </button>
        </div>

        <strong>{formatPrice(line.price * line.qty)}</strong>

        <button
          className="icon-button"
          onClick={() => onRemove(line.id)}
          aria-label={`Remove ${line.name} from cart`}
        >
          <Trash2 size={18} />
        </button>
      </div>

      {line.needsPrescription && (
        <div className="rx-box">
          <label>
            Prescription required for this item
            <select value={line.rx} onChange={(e) => onPrescription(line.id, e.target.value)}>
              <option value="">Choose an option...</option>
              {prescriptions.map((rx) => (
                <option key={rx.id} value={rx.id}>
                  Prescription {rx.id} ({formatDate(rx.date)})
                </option>
              ))}
              <option value="need">I need to provide a prescription</option>
            </select>
          </label>
          {showRxError && !line.rx && (
            <p className="field-error" role="alert">Please choose a prescription option.</p>
          )}
        </div>
      )}
    </li>
  );
}
