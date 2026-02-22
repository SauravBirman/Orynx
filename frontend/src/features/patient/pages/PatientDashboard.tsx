import { useEffect, useState } from "react";
import {
  Calendar,
  FileText,
  Search,
  Filter,
  ChevronDown,
  
  Plus,
  X,
  Loader2,
  Stethoscope,
  
  Clock,
  Building2,
  Activity,
  Heart,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { jwtDecode } from "jwt-decode";
import type { PatientAppointment, PatientMedicalRecord } from "../types";
import { getMyAppointments, getMyMedicalRecords } from "../services/patientService";
import PatientCalendar from "../../../shared/components/Calendar";

type DecodedToken = {
  sub: string;
  name?: string;
  role?: string;
};

type TabType = "appointments" | "records" | "overview" | "documents";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [records, setRecords] = useState<PatientMedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("appointments");
  const [selectedItem, setSelectedItem] = useState<PatientAppointment | PatientMedicalRecord | null>(null);

  const token = localStorage.getItem("token");
  let userName = "Patient";

  try {
    if (token) {
      const decoded = jwtDecode<DecodedToken>(token);
      userName = decoded?.name || decoded?.sub?.split("@")[0] || "Patient";
    }
  } catch {
    userName = "Patient";
  }

  const fetchData = async () => {
    try {
      setErrorMessage(null);
      const [appt, rec] = await Promise.all([
        getMyAppointments(),
        getMyMedicalRecords(),
      ]);
      setAppointments(Array.isArray(appt) ? appt : []);
      setRecords(Array.isArray(rec) ? rec : []);
    } catch (err) {
      console.error(err);
      // Try to extract a useful message
      const msg = (err as any)?.response?.data?.message || (err as any)?.response?.data || (err as any)?.message || String(err);
      setErrorMessage(String(msg));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // calendar is rendered via shared PatientCalendar component

  const upcomingAppointments = appointments
    .filter((a) => {
      if (a.status !== "BOOKED") return false;
      if (!a.appointmentTime) return false;
      const t = new Date(a.appointmentTime);
      return !isNaN(t.getTime()) && t > new Date();
    })
    .sort((a, b) => {
      const ta = a.appointmentTime ? new Date(a.appointmentTime).getTime() : Infinity;
      const tb = b.appointmentTime ? new Date(b.appointmentTime).getTime() : Infinity;
      return ta - tb;
    });

  const completedAppointments = appointments.filter((a) => a.status === "COMPLETED");

  const tabs = [
    { id: "appointments" as TabType, label: "Appointments", count: appointments.length },
    { id: "records" as TabType, label: "Medical Records", count: records.length },
    { id: "overview" as TabType, label: "Overview" },
    { id: "documents" as TabType, label: "Documents" },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "BOOKED":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "COMPLETED":
        return "bg-primary-500/20 text-primary-400 border-primary-500/30";
      case "CANCELLED":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-dark-600 text-dark-300 border-dark-500";
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "TBD";

    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "TBD";
    return d.toLocaleDateString();
  };

  const formatTime = (dateString: string) => {
    if (!dateString) return "TBD";

    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "TBD";
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center animate-pulse">
            <Loader2 className="w-6 h-6 text-white animate-spin" />
          </div>
          <p className="text-dark-400">Loading your health portal...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {errorMessage && (
        <div className="rounded-xl p-4 bg-red-500/10 border border-red-500/20 text-red-300 flex items-start justify-between">
          <div>
            <div className="font-medium text-red-200">Failed to load patient data</div>
            <div className="text-sm text-red-300 mt-1">{errorMessage}</div>
          </div>
          <div className="flex items-center gap-2">
            {String(errorMessage).toLowerCase().includes("patient profile not found") && (
              <button
                onClick={() => window.location.assign('/complete-details')}
                className="px-3 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium"
              >
                Complete profile
              </button>
            )}
            <button
              onClick={() => fetchData()}
              className="px-3 py-2 bg-dark-800/50 border border-dark-700/50 rounded-lg text-sm text-dark-300 hover:text-white"
            >
              Retry
            </button>
          </div>
        </div>
      )}
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-primary-600 via-primary-700 to-accent-600 p-6 lg:p-8">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-400 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
        
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Profile Info */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-2xl font-bold border border-white/20 shadow-xl">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{userName}'s Health Portal</h1>
                <div className="flex items-center gap-3 mt-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs font-medium border border-white/20">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    Active Patient
                  </span>
                  <span className="text-white/70 text-sm flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5" />
                    Health Score: Excellent
                  </span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6">
              <div className="text-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                <p className="text-white/60 text-xs">Appointments</p>
                <p className="text-2xl font-bold text-white">{appointments.length}</p>
              </div>
              <div className="text-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                <p className="text-white/60 text-xs">Records</p>
                <p className="text-2xl font-bold text-white">{records.length}</p>
              </div>
              <div className="text-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                <p className="text-white/60 text-xs">Upcoming</p>
                <p className="text-2xl font-bold text-emerald-400">{upcomingAppointments.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl p-4 border border-dark-700/50 hover:border-primary-500/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Total Visits</p>
              <p className="text-2xl font-bold text-white mt-1">{completedAppointments.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Activity className="w-5 h-5 text-primary-400" />
            </div>
          </div>
        </div>

        <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl p-4 border border-dark-700/50 hover:border-emerald-500/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Upcoming</p>
              <p className="text-2xl font-bold text-white mt-1">{upcomingAppointments.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl p-4 border border-dark-700/50 hover:border-accent-500/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Medical Records</p>
              <p className="text-2xl font-bold text-white mt-1">{records.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5 text-accent-400" />
            </div>
          </div>
        </div>

        <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl p-4 border border-dark-700/50 hover:border-cyan-500/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Health Status</p>
              <p className="text-lg font-bold text-emerald-400 mt-1">Good</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-dark-700/50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-all ${
              activeTab === tab.id
                ? "border-primary-500 text-primary-400"
                : "border-transparent text-dark-400 hover:text-dark-200"
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className={`ml-2 px-1.5 py-0.5 rounded text-xs ${
                activeTab === tab.id ? "bg-primary-500/20 text-primary-400" : "bg-dark-700 text-dark-400"
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="flex gap-6">
        {/* Left Column - List */}
        <div className="flex-1 space-y-4">
          {/* Search and Filters */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2.5 bg-dark-800/50 border border-dark-700/50 rounded-xl text-sm text-white placeholder:text-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500/50 transition-all"
              />
            </div>
            <button className="p-2.5 bg-dark-800/50 hover:bg-dark-700/50 border border-dark-700/50 rounded-xl transition-colors">
              <Filter className="w-4 h-4 text-dark-400" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-primary-500/20">
              <Plus className="w-4 h-4" />
              Book New
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 bg-dark-800/50 border border-dark-700/50 rounded-full text-sm text-dark-300 hover:bg-dark-700/50 hover:text-white transition-all">
              All
            </button>
            <button className="px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-sm text-emerald-400 hover:bg-emerald-500/30 transition-all">
              Upcoming
            </button>
            <button className="px-3 py-1.5 bg-dark-800/50 border border-dark-700/50 rounded-full text-sm text-dark-300 hover:bg-dark-700/50 hover:text-white transition-all">
              Completed
            </button>
          </div>

          {/* Items List */}
          <div className="space-y-3">
            {/* No appointments placeholder */}
            {activeTab === "appointments" && appointments.length === 0 && (
              <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 p-8 text-center">
                <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-dark-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No Appointments Yet</h3>
                <p className="text-dark-400 text-sm mb-4">Book your first appointment to get started</p>
                <button className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-lg text-sm font-medium">
                  Book Appointment
                </button>
              </div>
            )}

            {/* Appointments list */}
            {activeTab === "appointments" && appointments.map((apt) => (
              <div
                key={apt.id}
                onClick={() => setSelectedItem(apt)}
                className={`bg-dark-800/50 backdrop-blur-sm rounded-xl border p-4 cursor-pointer transition-all hover:bg-dark-700/50 ${
                  selectedItem && 'id' in selectedItem && selectedItem.id === apt.id
                    ? "border-primary-500/50 ring-2 ring-primary-500/20"
                    : "border-dark-700/50 hover:border-dark-600"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                        <Stethoscope className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">Dr. {apt.doctorName || "Unknown"}</h3>
                        <p className="text-dark-400 text-sm">{apt.doctorSpecialization || "General"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusStyle(apt.status)}`}>
                        {apt.status === "BOOKED" ? (
                          <><Clock className="w-3 h-3" /> Upcoming</>
                        ) : apt.status === "COMPLETED" ? (
                          <><CheckCircle2 className="w-3 h-3" /> Completed</>
                        ) : (
                          <><AlertCircle className="w-3 h-3" /> {apt.status}</>
                        )}
                      </span>
                      <span className="text-dark-500 text-xs flex items-center gap-1">
                        <Building2 className="w-3 h-3" />
                        {apt.hospitalName || "Unknown"}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">{formatDate(apt.appointmentTime)}</p>
                    <p className="text-xs text-dark-400 mt-1">{formatTime(apt.appointmentTime)}</p>
                  </div>
                </div>
              </div>
            ))}

            {activeTab === "records" && records.length === 0 && (
              <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 p-8 text-center">
                <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-dark-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No Medical Records</h3>
                <p className="text-dark-400 text-sm">Your medical records will appear here after consultations</p>
              </div>
            )}

            {activeTab === "records" && records.map((rec) => (
              <div
                key={rec.id}
                onClick={() => setSelectedItem(rec)}
                className={`bg-dark-800/50 backdrop-blur-sm rounded-xl border p-4 cursor-pointer transition-all hover:bg-dark-700/50 ${
                  selectedItem && 'id' in selectedItem && selectedItem.id === rec.id
                    ? "border-primary-500/50 ring-2 ring-primary-500/20"
                    : "border-dark-700/50 hover:border-dark-600"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{rec.diagnosis}</h3>
                        <p className="text-dark-400 text-sm">Dr. {rec.doctorName}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border bg-primary-500/20 text-primary-400 border-primary-500/30">
                      <FileText className="w-3 h-3" />
                      Medical Record
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">{formatDate(rec.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))}

            {activeTab === "overview" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 p-5">
                  <h3 className="text-dark-400 text-sm mb-2">Total Appointments</h3>
                  <p className="text-3xl font-bold text-white">{appointments.length}</p>
                  <div className="mt-3 flex items-center gap-2 text-emerald-400 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    Active
                  </div>
                </div>
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 p-5">
                  <h3 className="text-dark-400 text-sm mb-2">Medical Records</h3>
                  <p className="text-3xl font-bold text-white">{records.length}</p>
                  <div className="mt-3 flex items-center gap-2 text-primary-400 text-sm">
                    <FileText className="w-4 h-4" />
                    Documents
                  </div>
                </div>
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 p-5">
                  <h3 className="text-dark-400 text-sm mb-2">Upcoming</h3>
                  <p className="text-3xl font-bold text-emerald-400">{upcomingAppointments.length}</p>
                  <div className="mt-3 flex items-center gap-2 text-dark-400 text-sm">
                    <Clock className="w-4 h-4" />
                    Scheduled
                  </div>
                </div>
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 p-5">
                  <h3 className="text-dark-400 text-sm mb-2">Completed</h3>
                  <p className="text-3xl font-bold text-primary-400">{completedAppointments.length}</p>
                  <div className="mt-3 flex items-center gap-2 text-dark-400 text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    Finished
                  </div>
                </div>
              </div>
            )}

            {activeTab === "documents" && (
              <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 p-8 text-center">
                <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-dark-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No Documents Yet</h3>
                <p className="text-dark-400 text-sm">Your medical documents will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Detail Panel */}
  <div className="w-full lg:w-80 flex-shrink-0">
          {/* Always-visible calendar for quick overview */}
          <div className="mb-4">
            <PatientCalendar
              appointments={appointments}
              onSelectDate={(d) => {
                if (!d) { setSelectedItem(null); return; }
                const found = appointments.find(a => {
                  if (!a.appointmentTime) return false;
                  const dt = new Date(a.appointmentTime);
                  if (isNaN(dt.getTime())) return false;
                  return dt.toDateString() === d.toDateString();
                });
                setSelectedItem(found || null);
              }}
            />
          </div>

          {selectedItem && 'appointmentTime' in selectedItem ? (
            <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 overflow-hidden sticky top-6">
              <div className="p-5 border-b border-dark-700/50 bg-gradient-to-r from-primary-600/20 to-accent-600/20">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Appointment Details</h2>
                  <button onClick={() => setSelectedItem(null)} className="p-1 hover:bg-dark-700 rounded-lg transition-colors">
                    <X className="w-4 h-4 text-dark-400" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Dr. {(selectedItem as PatientAppointment).doctorName || "Unknown"}</h3>
                    <p className="text-dark-400 text-sm">{(selectedItem as PatientAppointment).doctorSpecialization || "General"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-dark-700/30 rounded-lg p-3">
                    <p className="text-xs text-dark-400 mb-1">Date</p>
                    <p className="text-sm font-medium text-white">
                      {formatDate((selectedItem as PatientAppointment).appointmentTime)}
                    </p>
                  </div>
                  <div className="bg-dark-700/30 rounded-lg p-3">
                    <p className="text-xs text-dark-400 mb-1">Time</p>
                    <p className="text-sm font-medium text-white">
                      {formatTime((selectedItem as PatientAppointment).appointmentTime)}
                    </p>
                  </div>
                </div>

                <div className="bg-dark-700/30 rounded-lg p-3">
                  <p className="text-xs text-dark-400 mb-1">Hospital</p>
                  <p className="text-sm font-medium text-white flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary-400" />
                    {(selectedItem as PatientAppointment).hospitalName || "Unknown"}
                  </p>
                </div>

                <div className="bg-dark-700/30 rounded-lg p-3">
                  <p className="text-xs text-dark-400 mb-1">Status</p>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusStyle((selectedItem as PatientAppointment).status)}`}>
                    {(selectedItem as PatientAppointment).status}
                  </span>
                </div>
              </div>

              {/* Calendar */}
              <div className="p-5 border-t border-dark-700/50">
                <PatientCalendar
                  appointments={appointments}
                  onSelectDate={(d) => {
                    if (!d) {
                      setSelectedItem(null);
                      return;
                    }
                    const found = appointments.find(a => {
                      if (!a.appointmentTime) return false;
                      const dt = new Date(a.appointmentTime);
                      if (isNaN(dt.getTime())) return false;
                      return dt.toDateString() === d.toDateString();
                    });
                    setSelectedItem(found || null);
                  }}
                />
              </div>
            </div>
          ) : selectedItem && 'diagnosis' in selectedItem ? (
            <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 overflow-hidden sticky top-6">
              <div className="p-5 border-b border-dark-700/50 bg-gradient-to-r from-accent-600/20 to-primary-600/20">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Record Details</h2>
                  <button onClick={() => setSelectedItem(null)} className="p-1 hover:bg-dark-700 rounded-lg transition-colors">
                    <X className="w-4 h-4 text-dark-400" />
                  </button>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <p className="text-xs text-dark-400 mb-1">Diagnosis</p>
                  <p className="font-medium text-white">{(selectedItem as PatientMedicalRecord).diagnosis}</p>
                </div>
                <div>
                  <p className="text-xs text-dark-400 mb-1">Doctor</p>
                  <p className="text-sm text-white">Dr. {(selectedItem as PatientMedicalRecord).doctorName}</p>
                </div>
                <div>
                  <p className="text-xs text-dark-400 mb-1">Date</p>
                  <p className="text-sm text-white">{formatDate((selectedItem as PatientMedicalRecord).createdAt)}</p>
                </div>
                {(selectedItem as PatientMedicalRecord).notes && (
                  <div>
                    <p className="text-xs text-dark-400 mb-1">Notes</p>
                    <p className="text-sm text-dark-300">{(selectedItem as PatientMedicalRecord).notes}</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl border border-dark-700/50 p-6 text-center sticky top-6">
              <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-dark-500" />
              </div>
              <h3 className="font-semibold text-white mb-2">Select an Item</h3>
              <p className="text-sm text-dark-400">Click on an appointment or record to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
