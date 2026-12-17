import { useState } from "react";
import { Link } from "react-router-dom";
import { demoAppointments, findDoctor, healthRecords, prescriptions } from "../data.js";
import { formatDate, sortNewestFirst, todayISO } from "../utils/helpers.js";
import { getSavedAppointments, getSavedProfile } from "../utils/storage.js";
import { useCart } from "../context/CartContext.jsx";
import ProfileForm from "../components/ProfileForm.jsx";
import AppointmentList from "../components/AppointmentList.jsx";
import HealthRecordCard from "../components/HealthRecordCard.jsx";
import RecordModal from "../components/RecordModal.jsx";
import OrderList from "../components/OrderList.jsx";

const tabs = [
  "Overview",
  "My Details",
  "Upcoming Appointments",
  "Past Appointments",
  "Recent Check-up",
  "Health Records",
  "Prescriptions",
  "Medicine Orders",
];

export default function Profile() {
  const { orders } = useCart();
  const [activeTab, setActiveTab] = useState("Overview");
  const [profile, setProfile] = useState(getSavedProfile);
  const [selectedRecord, setSelectedRecord] = useState(null); // record shown in the popup
  // demo appointments + appointments booked through the form (read once on load)
  const [appointments] = useState(() => [...demoAppointments, ...getSavedAppointments()]);

  // split appointments by date. Upcoming: soonest first. Past: newest first.
  const today = todayISO();
  const upcoming = appointments
    .filter((apt) => apt.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = sortNewestFirst(appointments.filter((apt) => apt.date < today));

  const records = sortNewestFirst(healthRecords);
  const checkups = records.filter((rec) => rec.visitType === "Health Check-up");
  const latestCheckup = checkups[0]; // list is newest first
  const sortedPrescriptions = sortNewestFirst(prescriptions);

  return (
    <div className="page-header-wrap">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Your details, appointments, health records and medicine orders.</p>
      </div>

      <section className="section profile-section">

        <div className="tab-list" role="tablist" aria-label="Profile sections">
          {tabs.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              className={`pill ${activeTab === tab ? "pill-active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="tab-panel" role="tabpanel">
          {activeTab === "Overview" && (
            <div className="overview-grid">
              <div className="card">
                <h3>{profile.fullName}</h3>
                <p className="muted">{profile.email}</p>
                <p className="muted">{profile.phone}</p>
              </div>
              <div className="card highlight-card">
                <h3>Latest check-up</h3>
                {latestCheckup ? (
                  <p><strong>{formatDate(latestCheckup.date)}</strong></p>
                ) : (
                  <p className="muted">No check-up recorded yet.</p>
                )}
              </div>
              <div className="card">
                <h3>Next appointment</h3>
                {upcoming.length > 0 ? (
                  <p>
                    <strong>{formatDate(upcoming[0].date)}</strong>
                    <br />
                    <span className="muted">{upcoming[0].department}</span>
                  </p>
                ) : (
                  <p className="muted">
                    None booked. <Link to="/book-appointment" className="inline-link">Book one</Link>
                  </p>
                )}
              </div>
              <div className="card">
                <h3>At a glance</h3>
                <p className="muted">{records.length} health records</p>
                <p className="muted">{sortedPrescriptions.length} prescriptions</p>
                <p className="muted">{orders.length} medicine orders</p>
              </div>
            </div>
          )}

          {activeTab === "My Details" && (
            <ProfileForm profile={profile} onSaved={setProfile} />
          )}

          {activeTab === "Upcoming Appointments" && (
            <AppointmentList
              appointments={upcoming}
              emptyText="You have no upcoming appointments."
            />
          )}

          {activeTab === "Past Appointments" && (
            <AppointmentList appointments={past} emptyText="No past appointments yet." />
          )}

          {activeTab === "Recent Check-up" && (
            <CheckupPanel checkups={checkups} onView={setSelectedRecord} />
          )}

          {activeTab === "Health Records" &&
            (records.length === 0 ? (
              <div className="empty-box">
                <p>No health records yet. Records appear here after a visit.</p>
                <Link to="/book-appointment" className="btn btn-primary">Book an Appointment</Link>
              </div>
            ) : (
              <ul className="item-list">
                {records.map((rec) => (
                  <HealthRecordCard key={rec.id} record={rec} onView={setSelectedRecord} />
                ))}
              </ul>
            ))}

          {activeTab === "Prescriptions" &&
            (sortedPrescriptions.length === 0 ? (
              <div className="empty-box"><p>No prescriptions yet.</p></div>
            ) : (
              <ul className="item-list">
                {sortedPrescriptions.map((rx) => {
                  const doctor = findDoctor(rx.doctorId);
                  return (
                    <li key={rx.id} className="card">
                      <strong>{rx.id} · {formatDate(rx.date)}</strong>
                      <p className="muted">{doctor ? doctor.name : "Doctor"}</p>
                      <p>{rx.medicines.join(", ")}</p>
                      <p className="muted">{rx.note}</p>
                    </li>
                  );
                })}
              </ul>
            ))}

          {activeTab === "Medicine Orders" && <OrderList orders={orders} />}
        </div>
      </section>

      {selectedRecord && (
        <RecordModal record={selectedRecord} onClose={() => setSelectedRecord(null)} />
      )}
    </div>
  );
}

// Latest check-up (highlighted) + a simple trend table when there are 2+ check-ups.
function CheckupPanel({ checkups, onView }) {
  if (checkups.length === 0) {
    return (
      <div className="empty-box">
        <p>No health check-up recorded yet.</p>
        <Link to="/book-appointment" className="btn btn-primary">Book a Check-up</Link>
      </div>
    );
  }

  const latest = checkups[0];

  return (
    <div>
      <div className="card highlight-card">
        <h3>Latest check-up: {formatDate(latest.date)}</h3>
        <table className="data-table">
          <thead>
            <tr><th>Measurement</th><th>Value</th><th>Unit</th></tr>
          </thead>
          <tbody>
            {latest.measurements.map((m) => (
              <tr key={m.label}><td>{m.label}</td><td>{m.value}</td><td>{m.unit}</td></tr>
            ))}
          </tbody>
        </table>
        <button className="btn btn-outline btn-small" onClick={() => onView(latest)}>
          View Details
        </button>
      </div>

      {/* trend only when there is enough data (at least 2 check-ups) */}
      {checkups.length >= 2 && (
        <div className="card" style={{ marginTop: "1.5rem" }}>
          <h3>Trend across check-ups</h3>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Measurement</th>
                  {checkups.map((c) => <th key={c.id}>{formatDate(c.date)}</th>)}
                </tr>
              </thead>
              <tbody>
                {latest.measurements.map((m) => (
                  <tr key={m.label}>
                    <td>{m.label} ({m.unit})</td>
                    {checkups.map((c) => {
                      const found = c.measurements.find((x) => x.label === m.label);
                      return <td key={c.id}>{found ? found.value : "-"}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
