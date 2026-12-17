import { findDoctor, demoAppointments, prescriptions } from "../data.js";
import { formatDate } from "../utils/helpers.js";
import Modal from "./Modal.jsx";

// Popup with the full details of one health record.
export default function RecordModal({ record, onClose }) {
  const doctor = findDoctor(record.doctorId);
  const appointment = demoAppointments.find((apt) => apt.id === record.appointmentId);
  const linkedPrescriptions = prescriptions.filter((rx) => rx.recordId === record.id);

  return (
    <Modal title={`${record.visitType} · ${formatDate(record.date)}`} onClose={onClose}>
      <p>
        <strong>Doctor:</strong> {doctor ? `${doctor.name} (${doctor.dept})` : "Not available"}
      </p>
      {appointment && (
        <p>
          <strong>Linked appointment:</strong> {appointment.id} on {formatDate(appointment.date)}
        </p>
      )}

      <h4>Measurements</h4>
      <table className="data-table">
        <thead>
          <tr><th>Measurement</th><th>Value</th><th>Unit</th></tr>
        </thead>
        <tbody>
          {record.measurements.map((m) => (
            <tr key={m.label}>
              <td>{m.label}</td><td>{m.value}</td><td>{m.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p><strong>Summary:</strong> {record.summary}</p>
      <p><strong>Follow-up note:</strong> {record.followUp}</p>

      {linkedPrescriptions.length > 0 && (
        <p>
          <strong>Prescription from this visit:</strong>{" "}
          {linkedPrescriptions.map((rx) => rx.id).join(", ")}
        </p>
      )}

    </Modal>
  );
}
