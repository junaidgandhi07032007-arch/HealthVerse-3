import { render, screen, fireEvent } from "@testing-library/react";
import { formatDate, formatPrice, sortNewestFirst } from "../utils/helpers.js";
import Modal from "../components/Modal.jsx";
import App from "../App.jsx";

// 1. Unit Tests (Pure utility functions)
describe("Unit Tests - Helper Functions", () => {
  test("formatPrice formats amount with rupee symbol", () => {
    expect(formatPrice(500)).toBe("₹500");
  });

  test("formatDate formats ISO date string properly", () => {
    expect(formatDate("2026-09-10")).toBe("10 Sep 2026");
    expect(formatDate("")).toBe("");
  });

  test("sortNewestFirst sorts items by date descending", () => {
    const items = [
      { id: 1, date: "2026-01-10" },
      { id: 2, date: "2026-05-20" },
    ];
    const sorted = sortNewestFirst(items);
    expect(sorted[0].id).toBe(2);
    expect(sorted[1].id).toBe(1);
  });
});

// 2. UI / Component Tests (Modal rendering & user interaction)
describe("UI Tests - Modal Component", () => {
  test("renders modal title, children, and triggers onClose on close button click", () => {
    const handleClose = jest.fn();
    render(
      <Modal title="Test Dialog" onClose={handleClose}>
        <p>Modal Body Content</p>
      </Modal>
    );

    expect(screen.getByRole("dialog", { name: "Test Dialog" })).toBeInTheDocument();
    expect(screen.getByText("Modal Body Content")).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Close dialog"));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

// 3. Integration Tests (App routing & navigation)
describe("Integration Tests - App Navigation", () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
  });

  test("renders home page and navigates to React Lab route", () => {
    render(<App />);
    const labLinks = screen.getAllByRole("link", { name: /react lab/i });
    expect(labLinks.length).toBeGreaterThan(0);

    fireEvent.click(labLinks[0]);
    expect(window.location.pathname).toBe("/react-lab");
  });
});
