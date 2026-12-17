import { useState } from "react";

// Shows the doctor's photo. If the image fails to load (or is missing),
// it shows a circle with the doctor's initials instead.
// `size` is "card" (small) or "large" (profile page).
export default function DoctorPhoto({ doctor, size = "card" }) {
  const [failed, setFailed] = useState(false);

  // "Dr. Ananya Sharma" -> "AS"
  const initials = doctor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((word) => word[0])
    .join("");

  if (failed || !doctor.photo) {
    return (
      <div
        className={`doctor-photo doctor-photo-${size} doctor-photo-fallback`}
        role="img"
        aria-label={`${doctor.name} (photo not available)`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      className={`doctor-photo doctor-photo-${size}`}
      src={doctor.photo}
      alt={`Portrait of ${doctor.name}, ${doctor.spec}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
