import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Calendar } from "lucide-react";
import { departments, doctors, findDoctor } from "../data.js";
import { todayISO } from "../utils/helpers.js";
import {
  KEYS,
  getSavedAppointments,
  getSavedProfile,
  saveToStorage,
} from "../utils/storage.js";

export default function AppointmentForm() {
  // /book-appointment?doctor=3 pre-selects a doctor (set by "Book" buttons)
  const [searchParams] = useSearchParams();
  const chosenDoctor = findDoctor(searchParams.get("doctor"));
  const profile = getSavedProfile();

  const [formData, setFormData] = useState({
    name: profile.fullName,
    phone: profile.phone,
    department: chosenDoctor ? chosenDoctor.dept : departments[0].name,
    doctorId: chosenDoctor ? String(chosenDoctor.id) : "",
    date: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // doctors shown in the dropdown = only the ones in the chosen department
  const departmentDoctors = doctors.filter((doc) => doc.dept === formData.department);

  // one generic handler works for every input because it reads `name`
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false); // reset success message on edit
  }

  // changing the department also clears the doctor choice
  function handleDepartmentChange(e) {
    setFormData((prev) => ({ ...prev, department: e.target.value, doctorId: "" }));
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.date) {
      setError("Please fill in your name, phone number and preferred date.");
      setSubmitted(false);
      return;
    }

    if (!/^[0-9+\-\s]{7,15}$/.test(formData.phone.trim())) {
      setError("Please enter a valid phone number.");
      setSubmitted(false);
      return;
    }

    if (formData.date < todayISO()) {
      setError("Please choose today's date or a future date.");
      setSubmitted(false);
      return;
    }

    // Save the request in this browser (localStorage) so it shows up under
    // "Upcoming appointments" on My Profile. There is no backend.
    const newAppointment = {
      id: "APT-" + String(Date.now()).slice(-6),
      date: formData.date,
      doctorId: formData.doctorId ? Number(formData.doctorId) : null,
      department: formData.department,
      status: "Requested (Demo)",
    };
    saveToStorage(KEYS.appointments, [newAppointment, ...getSavedAppointments()]);

    setError("");
    setSubmitted(true);
  }

  return (
    <section id="appointment" className="section appointment-section">
      <div className="appointment-card">
        <h2>
          <Calendar size={24} /> Book an Appointment
        </h2>
        <p className="section-subtitle" style={{ textAlign: "left" }}>
          Fill the form and our team will confirm your slot shortly.
        </p>

        <form onSubmit={handleSubmit} className="form">
          <label>
            Full Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
            />
          </label>

          <label>
            Department
            <select
              name="department"
              value={formData.department}
              onChange={handleDepartmentChange}
            >
              {departments.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Doctor (optional)
            <select name="doctorId" value={formData.doctorId} onChange={handleChange}>
              <option value="">Any available doctor</option>
              {departmentDoctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} - {doc.spec}
                </option>
              ))}
            </select>
          </label>

          <label>
            Preferred Date
            <input
              type="date"
              name="date"
              value={formData.date}
              min={todayISO()}
              onChange={handleChange}
            />
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button type="submit" className="btn btn-primary" disabled={submitted}>
            Confirm Appointment
          </button>

          {submitted && (
            <p className="form-success" role="status">
              Thanks, {formData.name}! Your appointment request for{" "}
              {formData.department} on {formData.date} has been received.{" "}
              <Link to="/profile" className="inline-link">View it in My Profile</Link>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
