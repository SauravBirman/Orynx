import api from "../../../shared/utils/api";
import type {
  DoctorAppointment,
  DoctorDashboardStats,
  CreateMedicalRecordPayload,
  DoctorProfile,
} from "../types";

/* =========================================
   Get doctor profile
   GET /doctor/profile
========================================= */

export const getDoctorProfile = async (): Promise<DoctorProfile> => {
  const res = await api.get("/doctor/profile");
  return res.data;
};

/* =========================================
   Get dashboard stats
   GET /doctor/dashboard/stats
========================================= */

export const getDoctorDashboardStats = async (): Promise<DoctorDashboardStats> => {
  const res = await api.get("/doctor/dashboard/stats");
  return res.data;
};

/* =========================================
   Get doctor's appointments
   GET /doctor/appointments
========================================= */

export const getDoctorAppointments = async (): Promise<DoctorAppointment[]> => {
  const res = await api.get("/doctor/appointments");
  return Array.isArray(res.data) ? res.data : [];
};

/* =========================================
   Mark appointment as complete
   PATCH /doctor/appointments/{id}/complete
========================================= */

export const completeAppointment = async (appointmentId: number): Promise<void> => {
  await api.patch(`/doctor/appointments/${appointmentId}/complete`);
};

/* =========================================
   Create medical record
   POST /doctor/records
========================================= */

export const createMedicalRecord = async (
  payload: CreateMedicalRecordPayload
): Promise<void> => {
  await api.post("/doctor/records", payload);
};
