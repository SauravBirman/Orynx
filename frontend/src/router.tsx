import { createBrowserRouter, Navigate } from "react-router-dom";
import { decodeToken } from "./shared/utils/jwt";

// Auth Pages
import LoginPage from "./features/auth/pages/LoginPage";
import RegisterPage from "./features/auth/pages/RegisterPage";
import CompleteDetailsPage from "./features/auth/pages/CompleteDetailsPage";

// Layout
import DashboardLayout from "./layout/DashboardLayout";
import ProtectedRoute from "./layout/ProtectedRoute";

// Hospital Pages
import HospitalDashboard from "./features/hospital/pages/HospitalDashboard";
import HospitalAppointmentsPage from "./features/hospital/pages/AppointmentsPage";
import DoctorsPage from "./features/hospital/pages/DoctorsPage";
import PatientsPage from "./features/hospital/pages/PatientsPage";

// Doctor Pages
import DoctorDashboard from "./features/doctor/pages/DoctorDashboard";
import DoctorAppointmentsPage from "./features/doctor/pages/AppointmentsPage";
import CreateMedicalRecordPage from "./features/doctor/pages/CreateMedicalRecordPage";

// Patient Pages
import PatientDashboard from "./features/patient/pages/PatientDashboard";
import MyAppointmentsPage from "./features/patient/pages/MyAppointmentsPage";
import MyMedicalRecordsPage from "./features/patient/pages/MyMedicalRecordsPage";

/* ===============================
   Root Redirect Based on Role
   =============================== */

const RootRedirect = () => {
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" />;

  const decoded = decodeToken(token);

  if (!decoded) return <Navigate to="/login" />;

  switch (decoded.role) {
    case "HOSPITAL_ADMIN":
      return <Navigate to="/hospital/dashboard" />;
    case "DOCTOR":
      return <Navigate to="/doctor/dashboard" />;
    case "PATIENT":
      return <Navigate to="/patient/dashboard" />;
    default:
      return <Navigate to="/login" />;
  }
};

/* ===============================
   Router Configuration
   =============================== */

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
  },

  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/complete-details", element: (
      <ProtectedRoute>
        <CompleteDetailsPage />
      </ProtectedRoute>
    )
  },

  /* ===============================
     HOSPITAL ROUTES
     =============================== */

  {
    path: "/hospital",
    element: (
      <ProtectedRoute role="HOSPITAL_ADMIN">
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <HospitalDashboard />,
      },
      {
        path: "appointments",
        element: <HospitalAppointmentsPage />,
      },
      {
        path: "doctors",
        element: <DoctorsPage />,
      },
      {
        path: "patients",
        element: <PatientsPage />,
      },
    ],
  },

  /* ===============================
     DOCTOR ROUTES
     =============================== */

  {
    path: "/doctor",
    element: (
      <ProtectedRoute role="DOCTOR">
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <DoctorDashboard />,
      },
      {
        path: "appointments",
        element: <DoctorAppointmentsPage />,
      },
      {
        path: "records",
        element: <CreateMedicalRecordPage />,
      },
    ],
  },

  /* ===============================
     PATIENT ROUTES
     =============================== */

  {
    path: "/patient",
    element: (
      <ProtectedRoute role="PATIENT">
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <PatientDashboard />,
      },
      {
        path: "appointments",
        element: <MyAppointmentsPage />,
      },
      {
        path: "records",
        element: <MyMedicalRecordsPage />,
      },
    ],
  },
]);
