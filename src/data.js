
import {
  Heart,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Activity,
} from "lucide-react";
import { addDays } from "./utils/helpers.js";

export const departments = [
  { icon: Heart, name: "Cardiology", desc: "Heart care & surgery" },
  { icon: Brain, name: "Neurology", desc: "Brain & nervous system" },
  { icon: Bone, name: "Orthopedics", desc: "Bones & joints" },
  { icon: Baby, name: "Pediatrics", desc: "Child healthcare" },
  { icon: Stethoscope, name: "General Medicine", desc: "Everyday health issues" },
  { icon: Activity, name: "Emergency Care", desc: "24x7 critical care" },
];

// NOTE: Doctors are SAMPLE / DEMO data. They are not real people and are not
// connected to any real hospital. Photos are stock placeholder portraits.
export const doctors = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    spec: "Cardiologist",
    exp: "15+ yrs experience",
    dept: "Cardiology",
    qualifications: "MBBS, MD (Medicine), DM (Cardiology)",
    fee: 800,
    availability: "Mon - Fri, 10:00 AM - 2:00 PM",
    bio: "focuses on heart health, routine cardiac check-ups and long-term follow-up care.",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Dr. Rohan Mehta",
    spec: "Neurologist",
    exp: "12+ yrs experience",
    dept: "Neurology",
    qualifications: "MBBS, MD (Medicine), DM (Neurology)",
    fee: 900,
    availability: "Tue - Sat, 11:00 AM - 3:00 PM",
    bio: "sees patients for headaches, nerve-related concerns and neurological follow-ups.",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Dr. Priya Nair",
    spec: "Pediatrician",
    exp: "10+ yrs experience",
    dept: "Pediatrics",
    qualifications: "MBBS, MD (Pediatrics)",
    fee: 600,
    availability: "Mon - Sat, 9:00 AM - 1:00 PM",
    bio: "child health check-ups, growth monitoring and vaccination guidance.",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 4,
    name: "Dr. Karan Verma",
    spec: "Orthopedic Surgeon",
    exp: "18+ yrs experience",
    dept: "Orthopedics",
    qualifications: "MBBS, MS (Orthopedics)",
    fee: 850,
    availability: "Mon, Wed, Fri, 2:00 PM - 6:00 PM",
    bio: "bone and joint care, sports injuries and post-surgery follow-up.",
    photo: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: 5,
    name: "Dr. Simran Kaur",
    spec: "General Physician",
    exp: "9+ yrs experience",
    dept: "General Medicine",
    qualifications: "MBBS, MD (General Medicine)",
    fee: 500,
    availability: "Mon - Sat, 10:00 AM - 4:00 PM",
    bio: "everyday health concerns, routine check-ups and general health advice.",
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: 6,
    name: "Dr. Arjun Rao",
    spec: "Emergency Medicine",
    exp: "11+ yrs experience",
    dept: "Emergency Care",
    qualifications: "MBBS, MD (Emergency Medicine)",
    fee: 700,
    availability: "Rotating shifts, 24x7 emergency desk",
    bio: "emergency and critical care with a focus on quick assessment.",
    photo: "https://randomuser.me/api/portraits/men/46.jpg",
  },
];

export function findDoctor(id) {
  return doctors.find((doc) => doc.id === Number(id));
}

export const testimonials = [
  {
    name: "Simran Kaur",
    text: "The doctors and staff at HealthVerse made a stressful time so much easier. Truly grateful.",
  },
  {
    name: "Arjun Patel",
    text: "Booking an appointment online took less than two minutes. Smooth experience end to end.",
  },
  {
    name: "Meera Iyer",
    text: "Clean facility, caring nurses, and quick emergency response. Highly recommend HealthVerse.",
  },
];

export const stats = [
  { label: "Years of Service", value: "25+" },
  { label: "Expert Doctors", value: "400+" },
  { label: "Beds Available", value: "1200+" },
  { label: "Cities Present", value: "18" },
];

// ---------------------------------------------------------------------------
// DEMO PATIENT DATA — all of this is made up. Not real patient information.
// ---------------------------------------------------------------------------

export const defaultProfile = {
  fullName: "Demo Patient",
  email: "demo.patient@example.com",
  phone: "9876543210",
  dob: "2000-01-15",
  gender: "",
  address: "12 Sample Street, Demo City, 000000",
  emergencyName: "",
  emergencyPhone: "",
};

// Sample appointments. The "upcoming" one is always 7 days from today so the
// demo never goes out of date. Appointments booked in the form are added later.
export const demoAppointments = [
  { id: "APT-101", date: "2025-11-12", doctorId: 5, department: "General Medicine", status: "Completed" },
  { id: "APT-102", date: "2026-03-18", doctorId: 1, department: "Cardiology", status: "Completed" },
  { id: "APT-103", date: "2026-06-02", doctorId: 5, department: "General Medicine", status: "Completed" },
  { id: "APT-104", date: "2026-09-10", doctorId: 5, department: "General Medicine", status: "Completed" },
  { id: "APT-105", date: addDays(7), doctorId: 1, department: "Cardiology", status: "Scheduled" },
];

// Sample health records. `appointmentId` links a record to an appointment above.
// Values are made-up examples, not real measurements.
export const healthRecords = [
  {
    id: "REC-1",
    date: "2025-11-12",
    appointmentId: "APT-101",
    doctorId: 5,
    visitType: "Health Check-up",
    measurements: [
      { label: "Weight", value: "68", unit: "kg" },
      { label: "Blood pressure", value: "118/76", unit: "mmHg" },
      { label: "Heart rate", value: "74", unit: "bpm" },
      { label: "Fasting blood sugar", value: "92", unit: "mg/dL" },
    ],
    summary: "Routine yearly check-up.",
    followUp: "Repeat the check-up after one year.",
  },
  {
    id: "REC-2",
    date: "2026-03-18",
    appointmentId: "APT-102",
    doctorId: 1,
    visitType: "Consultation",
    measurements: [
      { label: "Blood pressure", value: "120/78", unit: "mmHg" },
      { label: "Heart rate", value: "72", unit: "bpm" },
    ],
    summary: "General consultation with the cardiology department.",
    followUp: "Review again if needed.",
  },
  {
    id: "REC-3",
    date: "2026-06-02",
    appointmentId: "APT-103",
    doctorId: 5,
    visitType: "Consultation",
    measurements: [
      { label: "Temperature", value: "98.6", unit: "°F" },
    ],
    summary: "Short general consultation. A prescription was added to the file.",
    followUp: "Come back if symptoms continue.",
  },
  {
    id: "REC-4",
    date: "2026-09-10",
    appointmentId: "APT-104",
    doctorId: 5,
    visitType: "Health Check-up",
    measurements: [
      { label: "Weight", value: "67", unit: "kg" },
      { label: "Blood pressure", value: "116/74", unit: "mmHg" },
      { label: "Heart rate", value: "70", unit: "bpm" },
      { label: "Fasting blood sugar", value: "90", unit: "mg/dL" },
    ],
    summary: "Routine check-up.",
    followUp: "Next routine check-up in about a year.",
  },
];

// Sample prescriptions (medicine names only — no doses or advice).
export const prescriptions = [
  {
    id: "RX-201",
    date: "2026-06-02",
    doctorId: 5,
    recordId: "REC-3",
    medicines: ["Amoxicillin capsules"],
    note: "Prescription entry.",
  },
  {
    id: "RX-202",
    date: "2026-03-18",
    doctorId: 1,
    recordId: "REC-2",
    medicines: ["Atorvastatin tablets"],
    note: "Prescription entry.",
  },
];

// ---------------------------------------------------------------------------
// DEMO MEDICINE STORE — sample products and sample prices only.
// ---------------------------------------------------------------------------

export const medicineCategories = [
  "Pain & Fever",
  "Cold & Allergy",
  "Digestive Care",
  "Vitamins",
  "First Aid",
  "Prescription Medicines",
];

export const medicines = [
  { id: 1, name: "Paracetamol Tablets", category: "Pain & Fever", desc: "Over-the-counter tablets.", packSize: "Strip of 15", price: 30, needsPrescription: false },
  { id: 2, name: "Digital Thermometer", category: "Pain & Fever", desc: "Simple digital thermometer for home use.", packSize: "1 piece", price: 150, needsPrescription: false },
  { id: 3, name: "Cetirizine Tablets", category: "Cold & Allergy", desc: "Over-the-counter allergy tablets.", packSize: "Strip of 10", price: 25, needsPrescription: false },
  { id: 4, name: "Steam Inhaler Vapour Balm", category: "Cold & Allergy", desc: "Vapour balm for blocked nose.", packSize: "50 g jar", price: 90, needsPrescription: false },
  { id: 5, name: "ORS Sachets", category: "Digestive Care", desc: "Oral rehydration salts powder.", packSize: "Pack of 5 sachets", price: 55, needsPrescription: false },
  { id: 6, name: "Antacid Syrup", category: "Digestive Care", desc: "Over-the-counter antacid liquid.", packSize: "170 ml bottle", price: 85, needsPrescription: false },
  { id: 7, name: "Vitamin C Chewable Tablets", category: "Vitamins", desc: "Daily vitamin supplement tablets.", packSize: "Bottle of 60", price: 220, needsPrescription: false },
  { id: 8, name: "Vitamin D3 Capsules", category: "Vitamins", desc: "Vitamin supplement capsules.", packSize: "Strip of 4", price: 140, needsPrescription: false },
  { id: 9, name: "Adhesive Bandages", category: "First Aid", desc: "Assorted sizes of sticking plasters.", packSize: "Box of 50", price: 70, needsPrescription: false },
  { id: 10, name: "Antiseptic Liquid", category: "First Aid", desc: "Antiseptic liquid for minor cuts and scrapes.", packSize: "100 ml bottle", price: 65, needsPrescription: false },
  { id: 11, name: "Amoxicillin Capsules", category: "Prescription Medicines", desc: "Prescription-only antibiotic.", packSize: "Strip of 10", price: 120, needsPrescription: true },
  { id: 12, name: "Atorvastatin Tablets", category: "Prescription Medicines", desc: "Prescription-only tablets.", packSize: "Strip of 10", price: 180, needsPrescription: true },
  { id: 13, name: "Salbutamol Inhaler", category: "Prescription Medicines", desc: "Prescription-only inhaler.", packSize: "1 inhaler", price: 210, needsPrescription: true },
];

export function findMedicine(id) {
  return medicines.find((item) => item.id === id);
}
