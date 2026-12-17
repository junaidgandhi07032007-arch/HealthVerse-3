import { findDoctor } from "../data.js";
import { formatDate } from "../utils/helpers.js";

export default function HealthRecordCard({ record, onView }) {
  const doctor = findDoctor(record.doctorId);

  return (
    <li className="card item-row">
      <div>
        <strong>{formatDate(record.date)} · {record.visitType}</strong>
        <p className="muted">{doctor ? doctor.name : "Doctor"} · {doctor ? doctor.dept : ""}</p>
        <p className="record-summary">{record.summary}</p>
      </div>
      <button className="btn btn-outline btn-small" onClick={() => onView(record)}>
        View Details
      </button>
    </li>
  );
}
