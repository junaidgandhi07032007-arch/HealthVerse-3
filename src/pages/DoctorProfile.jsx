import { Link, useParams } from "react-router-dom";
import { Award, Calendar, Clock, IndianRupee } from "lucide-react";
import { findDoctor } from "../data.js";
import { formatPrice } from "../utils/helpers.js";
import DoctorPhoto from "../components/DoctorPhoto.jsx";

export default function DoctorProfile() {
  // the :id part of the URL (/doctors/3) comes from useParams
  const { id } = useParams();
  const doctor = findDoctor(id);

  if (!doctor) {
    return (
      <div className="page-header-wrap">
        <div className="page-header">
          <h1>Doctor not found</h1>
          <p>We could not find that doctor profile.</p>
        </div>
        <p className="center-text">
          <Link to="/doctors" className="btn btn-primary">Back to Doctors</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="page-header-wrap">
      <div className="page-header">
        <h1>{doctor.name}</h1>
        <p>{doctor.spec} · {doctor.dept}</p>
      </div>

      <section className="section">
        <div className="card doctor-detail">
          <DoctorPhoto doctor={doctor} size="large" />

          <div className="doctor-detail-text">
            <h2 className="left-text">{doctor.name}</h2>
            <p className="doctor-spec">{doctor.spec}</p>
            <p>{doctor.bio}</p>

            <ul className="detail-list">
              <li><Award size={16} /> <span><strong>Qualifications:</strong> {doctor.qualifications}</span></li>
              <li><Clock size={16} /> <span><strong>Experience:</strong> {doctor.exp}</span></li>
              <li><Calendar size={16} /> <span><strong>Availability:</strong> {doctor.availability}</span></li>
              <li><IndianRupee size={16} /> <span><strong>Consultation fee:</strong> {formatPrice(doctor.fee)}</span></li>
            </ul>

            <div className="doctor-actions left">
              <Link to={`/book-appointment?doctor=${doctor.id}`} className="btn btn-primary">
                Book Appointment
              </Link>
              <Link to="/doctors" className="btn btn-outline">Back to Doctors</Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
