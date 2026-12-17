import { Link } from "react-router-dom";
import { doctors } from "../data.js";
import DoctorPhoto from "./DoctorPhoto.jsx";

export default function Doctors({ activeDept }) {
  // if a department is selected, only show doctors from that department
  const visibleDoctors = activeDept
    ? doctors.filter((doc) => doc.dept === activeDept)
    : doctors;

  return (
    <section id="doctors" className="section">
      <h2>Meet Our Doctors</h2>
      <p className="section-subtitle">
        {activeDept
          ? `Showing doctors in ${activeDept}`
          : "Experienced specialists dedicated to your wellbeing."}
      </p>

      <div className="grid grid-4">
        {visibleDoctors.map((doc) => (
          <div key={doc.id} className="card doctor-card">
            <DoctorPhoto doctor={doc} />
            <h3>{doc.name}</h3>
            <p className="doctor-spec">{doc.spec}</p>
            <p className="doctor-exp">{doc.exp}</p>

            <div className="doctor-actions">
              <Link to={`/doctors/${doc.id}`} className="btn btn-outline btn-small">
                View Profile
              </Link>
              <Link
                to={`/book-appointment?doctor=${doc.id}`}
                className="btn btn-primary btn-small"
              >
                Book
              </Link>
            </div>
          </div>
        ))}

        {/* empty state when a filter matches nothing */}
        {visibleDoctors.length === 0 && (
          <p className="empty-state">No doctors found for this department yet.</p>
        )}
      </div>
    </section>
  );
}
