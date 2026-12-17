import { Link } from "react-router-dom";
import { findDoctor } from "../data.js";
import { formatDate } from "../utils/helpers.js";

// Shows a list of appointments, or a friendly empty state.
export default function AppointmentList({ appointments, emptyText }) {
  if (appointments.length === 0) {
    return (
      <div className="empty-box">
        <p>{emptyText}</p>
        <Link to="/book-appointment" className="btn btn-primary">Book an Appointment</Link>
      </div>
    );
  }

  return (
    <ul className="item-list">
      {appointments.map((apt) => {
        const doctor = findDoctor(apt.doctorId);
        return (
          <li key={apt.id} className="card item-row">
            <div>
              <strong>{formatDate(apt.date)}</strong>
              <p className="muted">
                {doctor ? doctor.name : "Any available doctor"} · {apt.department}
              </p>
            </div>
            <span className="badge">{apt.status}</span>
          </li>
        );
      })}
    </ul>
  );
}
