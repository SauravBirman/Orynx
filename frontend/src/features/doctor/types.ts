export type DoctorAppointment = {
  id: number;
  patientName: string;
  patientEmail: string;
  appointmentTime: string;
  status: "BOOKED" | "COMPLETED" | "CANCELLED";
  notes?: string;
};

export type DoctorDashboardStats = {
  totalAppointments: number;
  todayAppointments: number;
  completedAppointments: number;
  pendingAppointments: number;
};

export type CreateMedicalRecordPayload = {
  appointmentId: number;
  diagnosis: string;
  notes?: string;
  prescriptions?: Prescription[];
};

export type Prescription = {
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
};

export type DoctorProfile = {
  id: number;
  name: string;
  email: string;
  specialization: string;
  hospitalName: string;
};
