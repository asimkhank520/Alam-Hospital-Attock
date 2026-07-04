export interface DoctorSpecialist {
  id: string;
  title: string;
  department: string;
  description: string;
  iconName: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  category: "diagnostic" | "clinical" | "infrastructure" | "support";
  description: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface AppointmentFormInput {
  name: string;
  phone: string;
  specialist: string;
  date: string;
  timeSlot: string;
  notes?: string;
}
