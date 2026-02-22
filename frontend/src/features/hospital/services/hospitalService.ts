import api from "../../../shared/utils/api"
import type { Doctor } from "../types"
import type { Appointment } from "../types"
import type { Patient } from "../types"


/* ===============================
   Get All Doctors
   =============================== */

export const getDoctors = async (): Promise<Doctor[]> => {
  const response = await api.get("/hospital/doctors")

  // MUST return array only
  return response.data
}

export const getStats = async () => {
  const response = await api.get("/hospital/stats");
  return response.data;
}

/* ===============================
   Create Doctor
   =============================== */

export const createDoctor = async (data: {
  name: string
  specialization: string
  email: string
  password: string
}) => {
  const response = await api.post("/hospital/doctors", data)
  return response.data
}

export const toggleDoctorStatus = async (id: number) => {
  const res = await api.patch(`/hospital/doctors/${id}/status`)
  return res.data
}

export const deleteDoctor = async (id: number) => {
  await api.delete(`/hospital/doctors/${id}`)
}


/* ===============================
   GET appointments
=============================== */

export const getAppointments = async (): Promise<Appointment[]> => {
  const res = await api.get("/hospital/appointments")
  const data = res.data

  // Normalize appointments so UI can rely on a flattened shape
  const normalized = (Array.isArray(data) ? data : []).map((it: any) => {
    if (it.appointmentTime || it.dateTime || it.appointment_time) {
      const appointmentTime = it.appointmentTime || it.dateTime || it.appointment_time
      return {
        id: it.id,
        appointmentTime,
        doctorId: it.doctorId || it.doctor?.id,
        doctorName: it.doctorName || it.doctor?.name,
        patientId: it.patientId || it.patient?.id,
        patientName: it.patientName || it.patient?.patientName || it.patient?.name,
        hospitalId: it.hospitalId || it.hospital?.id,
        hospitalName: it.hospitalName || it.hospital?.name,
        status: (it.status && typeof it.status === 'string') ? it.status : (it.status ? String(it.status) : undefined),
      }
    }

    return {
      id: it.id,
      appointmentTime: it.dateTime || it.appointmentTime,
      doctorId: it.doctor?.id,
      doctorName: it.doctor?.name,
      patientId: it.patient?.id,
      patientName: it.patient?.patientName || it.patient?.name,
      hospitalId: it.hospital?.id,
      hospitalName: it.hospital?.name,
      status: it.status ? String(it.status) : undefined,
    }
  })

  return normalized
}

/* ===============================
   CREATE appointment
=============================== */

export const createAppointment = async (data: {
  doctorId: number
  healthId: string
  appointmentTime: string
}) => {
  const res = await api.post("/hospital/appointments", data)
  return res.data
}

/* ===============================
   CANCEL appointment
=============================== */

export const cancelAppointment = async (id: number) => {
  const res = await api.patch(`/hospital/appointments/${id}/cancel`)
  return res.data
}


export const getPatients = async () => {
  const res = await api.get("/hospital/patients")

  // ensure array
  if (Array.isArray(res.data)) {
    return res.data
  }

  if (res.data?.data && Array.isArray(res.data.data)) {
    return res.data.data
  }

  return []
}

export const getPatientById = async (id: number): Promise<Patient> => {
  const res = await api.get(`/hospital/patients/${id}`)
  return res.data
}


// export const getAppointments = async () => {
//   const res = await api.get("/hospital/appointments")
//   return res.data
// }

// export const createAppointment = async (data: {
//   doctorId: number
//   patientId: number
//   appointmentTime: string
// }) => {
//   const res = await api.post("/hospital/appointments", data)
//   return res.data
// }
