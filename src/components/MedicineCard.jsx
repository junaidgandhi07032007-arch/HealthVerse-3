import { BriefcaseMedical, Droplets, Pill, Sparkles, Thermometer, Wind } from "lucide-react";
import { formatPrice } from "../utils/helpers.js";

// One icon per category (icons are used instead of photos, so nothing can fail to load).
const categoryIcons = {
  "Pain & Fever": Thermometer,
  "Cold & Allergy": Wind,
  "Digestive Care": Droplets,
  Vitamins: Sparkles,
  "First Aid": BriefcaseMedical,
  "Prescription Medicines": Pill,
};

export default function MedicineCard({ medicine, qtyInCart, onAdd }) {
  const Icon = categoryIcons[medicine.category] || Pill;

  return (
    <div className="card medicine-card">
      <div className="medicine-icon">
        <Icon size={28} />
      </div>
      <h3>{medicine.name}</h3>
      <p className="muted">{medicine.category}</p>
      <p className="medicine-desc">{medicine.desc}</p>
      <p className="muted">Pack: {medicine.packSize}</p>
      <p className="medicine-price">{formatPrice(medicine.price)}</p>

      {medicine.needsPrescription ? (
        <p className="badge badge-warn">Prescription required</p>
      ) : (
        <p className="badge">No prescription needed</p>
      )}

      <button className="btn btn-primary btn-small" onClick={() => onAdd(medicine.id)}>
        Add to Cart{qtyInCart > 0 ? ` (${qtyInCart} in cart)` : ""}
      </button>
    </div>
  );
}
