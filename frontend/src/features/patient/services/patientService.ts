import api from "../../../shared/utils/api"
import type {
  PatientProfile,
  PatientDashboardStats,
  PatientAppointment,
  PatientMedicalRecord
} from "../types"


/* =========================================
   Get logged-in patient profile
   GET /patient/profile
========================================= */

export const getPatientProfile = async (): Promise<PatientProfile> => {
  const res = await api.get("/patient/profile")
  return res.data
}


/* =========================================
   Dashboard stats
   GET /patient/dashboard/stats
========================================= */

export const getPatientDashboardStats =
  async (): Promise<PatientDashboardStats> => {

  const res = await api.get("/patient/dashboard/stats")
  return res.data
}


/* =========================================
   Get my appointments
   GET /patient/appointments
========================================= */

export const getMyAppointments =
  async (): Promise<PatientAppointment[]> => {

  const res = await api.get("/patient/appointments")

  // DEV: log raw backend payload so we can inspect why names/times are missing in the UI.
  // You can remove this console.debug after we diagnose the issue.
  try {
    // use console.debug so it doesn't clutter normal logs; open DevTools Console to view
    // eslint-disable-next-line no-console
    console.debug("[DEBUG] raw /patient/appointments response:", res.data)
    // eslint-disable-next-line no-console
    if (Array.isArray(res.data) && res.data.length > 0) console.debug("[DEBUG] first appointment JSON:\n" + JSON.stringify(res.data[0], null, 2))
  } catch (e) {
    // ignore
  }

  const data = Array.isArray(res.data) ? res.data : (res.data?.data && Array.isArray(res.data.data) ? res.data.data : [])

  // Normalize backend shapes to the frontend PatientAppointment type.
  const normalized = data.map((it: any) => {
    // possible time fields
    const rawTime = it.appointmentTime || it.dateTime || it.appointment_time || it.date || it.time;
    let appointmentTime: string | undefined = undefined;
    try {
      if (rawTime) {
        const d = new Date(rawTime);
        if (!isNaN(d.getTime())) appointmentTime = d.toISOString();
      }
    } catch (e) {
      appointmentTime = undefined;
    }

    // Helper: shallow recursive search for name-like fields in an object
    const findName = (obj: any): string | null => {
      if (!obj || typeof obj !== 'object') return null
      const keys = Object.keys(obj)
      // direct candidates
      for (const k of keys) {
        const v = obj[k]
        if (typeof v === 'string' && /(^|_|-|\b)(name|full|display|title|label|username|doctorName|patientName)($|_|-|\b)/i.test(k)) {
          if (v.trim()) return v.trim()
        }
      }
      // try combined first/last
      const first = obj.firstName || obj.first_name || obj.first || obj.givenName
      const last = obj.lastName || obj.last_name || obj.last || obj.familyName
      if ((first || last) && (String(first).trim() || String(last).trim())) {
        return `${first || ''} ${last || ''}`.trim()
      }
      // nested one-level search
      for (const k of keys) {
        const v = obj[k]
        if (v && typeof v === 'object') {
          const found = findName(v)
          if (found) return found
        }
      }
      return null
    }

    const rawDoctor = it.doctor || {}
    const candidateDoctor = it.doctorName || it.doctor?.name || it.doctor?.fullName || findName(rawDoctor)
    const doctorName = candidateDoctor || 'Unknown'

    const doctorSpecialization = it.doctorSpecialization || rawDoctor.specialization || rawDoctor.speciality || rawDoctor.field || 'General Practice'

    const rawHospital = it.hospital || {}
    const hospitalName = it.hospitalName || rawHospital.name || rawHospital.hospitalName || findName(rawHospital) || 'Unknown'

    const status = (it.status && typeof it.status === 'string') ? it.status : (it.status ? String(it.status) : 'BOOKED')

    return {
      id: it.id,
      appointmentTime: appointmentTime || "",
      doctorName,
      doctorSpecialization,
      hospitalName,
      status,
    } as PatientAppointment
  })

  return normalized
}


/* =========================================
   Get my medical records
   GET /patient/records
========================================= */

export const getMyMedicalRecords =
  async (): Promise<PatientMedicalRecord[]> => {

  const res = await api.get("/patient/records")

  return Array.isArray(res.data) ? res.data : []
}


/* =========================================
   Get single medical record details
   GET /patient/records/{id}
========================================= */

export const getMedicalRecordDetails =
  async (recordId: number): Promise<PatientMedicalRecord> => {

  const res = await api.get(`/patient/records/${recordId}`)
  return res.data
}


/* =========================================
   Cancel appointment
   PATCH /patient/appointments/{id}/cancel
========================================= */

export const cancelAppointment =
  async (appointmentId: number): Promise<void> => {

  await api.patch(`/patient/appointments/${appointmentId}/cancel`)
}
