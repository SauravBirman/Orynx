export interface Doctor {
  id: number
  name: string
  specialization: string
  createdAt: string
  userAuth: {
    id: number
    email: string
    role: string
    status?: string
  }
  status: "ACTIVE" | "INACTIVE"
}

export type AppointmentStatus =
  | "BOOKED"
  | "COMPLETED"
  | "CANCELLED"

export type Appointment = {
  id: number
  appointmentTime: string
  doctorId: number
  doctorName: string
  patientId: number
  patientName: string
  hospitalId: number
  hospitalName: string
  status: AppointmentStatus
}


export type Patient = {

  id: number
  name: string
  email: string
  mobile: string
  healthId: string
  gender: string

}


