export type PatientProfile = {

  id: number
  name: string
  email: string
  mobile: string
  healthId: string
  gender: string
}


export type PatientDashboardStats = {

  totalAppointments: number
  upcomingAppointments: number
  completedAppointments: number
  medicalRecordsCount: number
}


export type PatientAppointment = {

  id: number

  appointmentTime: string

  doctorName: string
  doctorSpecialization: string

  hospitalName: string

  status: "BOOKED" | "COMPLETED" | "CANCELLED"
}


export type PatientMedicalRecord = {

  id: number

  diagnosis: string
  notes: string

  doctorName: string

  createdAt: string
}
