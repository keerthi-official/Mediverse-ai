export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  hospital: string;
  rating: number;
  experience: number;
  fee: number;
  available: boolean;
  initials: string;
  color: string;
  about: string;
};

export const doctors: Doctor[] = [
  { id: "1", name: "Dr. Arun Kumar", specialization: "Cardiologist", hospital: "GH Hospital", rating: 4.8, experience: 10, fee: 600, available: true, initials: "AK", color: "from-teal-400 to-cyan-500", about: "Senior interventional cardiologist with a decade of experience treating complex cardiac conditions." },
  { id: "2", name: "Dr. Priya Sharma", specialization: "Neurologist", hospital: "Indira Gandhi Hospital", rating: 4.7, experience: 8, fee: 800, available: false, initials: "PS", color: "from-purple-400 to-pink-500", about: "Specialist in stroke care, epilepsy and neurodegenerative disorders." },
  { id: "3", name: "Dr. John Mathew", specialization: "Orthopedic", hospital: "JIPMER", rating: 4.9, experience: 12, fee: 700, available: true, initials: "JM", color: "from-blue-400 to-indigo-500", about: "Joint replacement and sports medicine expert, fellowship trained." },
  { id: "4", name: "Dr. Meena Ravi", specialization: "Dermatologist", hospital: "Sigma Hospital", rating: 4.6, experience: 7, fee: 500, available: true, initials: "MR", color: "from-amber-400 to-orange-500", about: "Aesthetic and clinical dermatology, laser therapy specialist." },
  { id: "5", name: "Dr. David Kumar", specialization: "General Physician", hospital: "City Medical Center", rating: 4.5, experience: 9, fee: 400, available: false, initials: "DK", color: "from-emerald-400 to-teal-500", about: "Family medicine, preventive care and chronic disease management." },
];

export type BloodStock = {
  group: string;
  status: "Available" | "Low Stock" | "Limited" | "Emergency";
  bank: string;
  units: number;
  distance: string;
};

export const bloodStock: BloodStock[] = [
  { group: "O+", status: "Available", bank: "GH Blood Bank", units: 42, distance: "1.2 km" },
  { group: "A+", status: "Low Stock", bank: "JIPMER Blood Center", units: 8, distance: "3.4 km" },
  { group: "B+", status: "Available", bank: "Sigma Blood Bank", units: 27, distance: "2.1 km" },
  { group: "AB-", status: "Emergency", bank: "City Blood Hub", units: 2, distance: "4.6 km" },
  { group: "O-", status: "Limited", bank: "Indira Gandhi Blood Bank", units: 5, distance: "5.0 km" },
];

export type MedEvent = {
  id: string;
  title: string;
  location: string;
  date: string;
  category: string;
  attendees: number;
};

export const events: MedEvent[] = [
  { id: "e1", title: "Free Diabetes Checkup Camp", location: "Pondicherry", date: "Tomorrow • 9:00 AM", category: "Checkup", attendees: 142 },
  { id: "e2", title: "Blood Donation Camp", location: "JIPMER", date: "Sunday • 10:00 AM", category: "Donation", attendees: 320 },
  { id: "e3", title: "Vaccination Drive", location: "Chennai", date: "15 June • 8:00 AM", category: "Vaccination", attendees: 580 },
  { id: "e4", title: "Women Health Awareness", location: "GH Hospital", date: "20 June • 11:00 AM", category: "Awareness", attendees: 96 },
  { id: "e5", title: "Eye Checkup Camp", location: "Sigma Hospital", date: "22 June • 9:30 AM", category: "Checkup", attendees: 78 },
];

export type Report = {
  id: string;
  name: string;
  doctor: string;
  date: string;
  type: string;
  summary: string;
  status: "normal" | "attention" | "critical";
};

export const reports: Report[] = [
  { id: "r1", name: "Complete Blood Count", doctor: "Dr. Arun Kumar", date: "12 May 2026", type: "Blood Test", summary: "All values within normal range. Hemoglobin slightly elevated — stay hydrated.", status: "normal" },
  { id: "r2", name: "Lipid Profile", doctor: "Dr. David Kumar", date: "02 May 2026", type: "Blood Test", summary: "LDL cholesterol is above the normal range. Reduce saturated fat intake and exercise regularly.", status: "attention" },
  { id: "r3", name: "HbA1c Diabetes Panel", doctor: "Dr. Meena Ravi", date: "18 Apr 2026", type: "Diagnostic", summary: "Your sugar level is above the normal range. Please reduce sugar intake and consult your doctor.", status: "critical" },
  { id: "r4", name: "Chest X-Ray", doctor: "Dr. John Mathew", date: "08 Apr 2026", type: "Imaging", summary: "Lungs clear. No acute findings. Mild posture-related curvature noted.", status: "normal" },
];

export type Notif = { id: string; title: string; body: string; time: string; type: "appointment" | "report" | "blood" | "event" };
export const notifications: Notif[] = [
  { id: "n1", title: "Appointment confirmed", body: "Dr. Arun Kumar tomorrow at 10:30 AM", time: "2m ago", type: "appointment" },
  { id: "n2", title: "AI report ready", body: "Your Lipid Profile summary is available", time: "1h ago", type: "report" },
  { id: "n3", title: "Urgent blood request", body: "AB- needed at City Blood Hub", time: "3h ago", type: "blood" },
  { id: "n4", title: "Free Diabetes Camp", body: "Tomorrow 9:00 AM in Pondicherry", time: "Yesterday", type: "event" },
];

export const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM", "03:00 PM", "04:00 PM"];
