import { useState } from "react";
import { KEYS, saveToStorage } from "../utils/storage.js";
import { todayISO } from "../utils/helpers.js";

const phonePattern = /^[0-9+\-\s]{7,15}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an object like { email: "message" } — empty object means no errors.
function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) errors.fullName = "Full name is required.";

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!emailPattern.test(values.email.trim())) errors.email = "Enter a valid email address.";

  if (!values.phone.trim()) errors.phone = "Phone number is required.";
  else if (!phonePattern.test(values.phone.trim())) errors.phone = "Enter a valid phone number.";

  if (!values.dob) errors.dob = "Date of birth is required.";
  else if (values.dob > todayISO()) errors.dob = "Date of birth cannot be in the future.";

  if (values.address.trim().length < 10) errors.address = "Enter your full address (at least 10 characters).";

  // emergency contact is optional, but if a phone is typed it must be valid
  if (values.emergencyPhone.trim() && !phonePattern.test(values.emergencyPhone.trim())) {
    errors.emergencyPhone = "Enter a valid emergency phone number.";
  }

  return errors;
}

export default function ProfileForm({ profile, onSaved }) {
  const [values, setValues] = useState(profile);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setMessage({ type: "", text: "" });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const foundErrors = validate(values);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      setMessage({ type: "error", text: "Please fix the highlighted fields." });
      return;
    }

    const saved = saveToStorage(KEYS.profile, values);
    if (!saved) {
      setMessage({ type: "error", text: "Could not save: browser storage is unavailable." });
      return;
    }
    onSaved(values);
    setMessage({ type: "success", text: "Profile saved successfully." });
  }

  // small helper so each field does not repeat the error markup
  function FieldError({ name }) {
    return errors[name] ? <span className="field-error" role="alert">{errors[name]}</span> : null;
  }

  return (
    <form onSubmit={handleSubmit} className="form profile-form" noValidate>
      <label>
        Full name *
        <input name="fullName" value={values.fullName} onChange={handleChange} />
        <FieldError name="fullName" />
      </label>

      <label>
        Email *
        <input type="email" name="email" value={values.email} onChange={handleChange} />
        <FieldError name="email" />
      </label>

      <label>
        Phone *
        <input type="tel" name="phone" value={values.phone} onChange={handleChange} />
        <FieldError name="phone" />
      </label>

      <label>
        Date of birth *
        <input type="date" name="dob" value={values.dob} max={todayISO()} onChange={handleChange} />
        <FieldError name="dob" />
      </label>

      <label>
        Gender (optional)
        <select name="gender" value={values.gender} onChange={handleChange}>
          <option value="">Prefer not to say</option>
          <option value="Female">Female</option>
          <option value="Male">Male</option>
          <option value="Other">Other</option>
        </select>
      </label>

      <label className="full-width">
        Home / delivery address *
        <textarea name="address" rows="3" value={values.address} onChange={handleChange} />
        <FieldError name="address" />
      </label>

      <label>
        Emergency contact name (optional)
        <input name="emergencyName" value={values.emergencyName} onChange={handleChange} />
      </label>

      <label>
        Emergency contact phone (optional)
        <input type="tel" name="emergencyPhone" value={values.emergencyPhone} onChange={handleChange} />
        <FieldError name="emergencyPhone" />
      </label>

      <div className="full-width">
        <button type="submit" className="btn btn-primary">Save Profile</button>
        {message.text && (
          <p
            className={message.type === "success" ? "form-success" : "form-error"}
            role={message.type === "success" ? "status" : "alert"}
            style={{ marginTop: "0.75rem" }}
          >
            {message.text}
          </p>
        )}
      </div>
    </form>
  );
}
