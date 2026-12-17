import { useEffect, useRef } from "react";
import { X } from "lucide-react";

// A simple popup dialog. Closes with the X button, the Escape key,
// or a click on the dark background.
export default function Modal({ title, onClose, children }) {
  const closeButtonRef = useRef(null);

  // when the dialog opens, move keyboard focus to the close button
  useEffect(() => {
    closeButtonRef.current.focus();
  }, []);

  // listen for the Escape key while the dialog is open
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()} // clicks inside should not close it
      >
        <div className="modal-header">
          <h3>{title}</h3>
          <button
            ref={closeButtonRef}
            className="icon-button"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
