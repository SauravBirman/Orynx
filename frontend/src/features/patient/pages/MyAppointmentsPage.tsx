import { useEffect, useState } from "react";
import {
  Calendar,
  Search,
  Filter,
  Clock,
  MapPin,
  Stethoscope,
  XCircle,
  CheckCircle2,
  CalendarX,
  Loader2,
  ChevronDown,
  X,
} from "lucide-react";
import SmallCalendar from "../../../shared/components/Calendar";
import type { PatientAppointment } from "../types";
import { getMyAppointments, cancelAppointment } from "../services/patientService";

type StatusFilter = "ALL" | "BOOKED" | "COMPLETED" | "CANCELLED";

const MyAppointmentsPage = () => {
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [cancellingId, setCancellingId] = useState<number | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const fetchAppointments = async () => {
    try {
      const data = await getMyAppointments();
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (id: number) => {
    if (!confirm("Are you sure you want to cancel this appointment?")) return;
    
    setCancellingId(id);
    try {
      await cancelAppointment(id);
      await fetchAppointments();
    } catch (err) {
      console.error(err);
      alert("Failed to cancel appointment");
    } finally {
      setCancellingId(null);
    }
  };

  const filteredAppointments = appointments
    .filter((apt) => {
      const doctor = (apt.doctorName || "").toLowerCase();
      const hospital = (apt.hospitalName || "").toLowerCase();
      const q = searchQuery.toLowerCase();
      const matchesSearch = doctor.includes(q) || hospital.includes(q);
      const matchesStatus = statusFilter === "ALL" || apt.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const ta = a.appointmentTime ? new Date(a.appointmentTime).getTime() : 0;
      const tb = b.appointmentTime ? new Date(b.appointmentTime).getTime() : 0;
      return tb - ta;
    });

  const formatDate = (dateString?: string) => {
    if (!dateString) return "TBD";
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "TBD";
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (dateString?: string) => {
    if (!dateString) return "TBD";
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "TBD";
    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getStatusConfig = (status: PatientAppointment["status"]) => {
    switch (status) {
      case "BOOKED":
        return {
          label: "Upcoming",
          icon: Clock,
          className: "bg-primary-500/20 text-primary-400 border-primary-500/30",
        };
      case "COMPLETED":
        return {
          label: "Completed",
          icon: CheckCircle2,
          className: "bg-success/20 text-success border-success/30",
        };
      case "CANCELLED":
        return {
          label: "Cancelled",
          icon: XCircle,
          className: "bg-danger/20 text-danger border-danger/30",
        };
      default:
        return {
          label: status,
          icon: Clock,
          className: "bg-dark-600/50 text-dark-400 border-dark-600",
        };
    }
  };

  const statusFilters: { value: StatusFilter; label: string; count: number }[] = [
    { value: "ALL", label: "All", count: appointments.length },
    { value: "BOOKED", label: "Upcoming", count: appointments.filter((a) => a.status === "BOOKED").length },
    { value: "COMPLETED", label: "Completed", count: appointments.filter((a) => a.status === "COMPLETED").length },
    { value: "CANCELLED", label: "Cancelled", count: appointments.filter((a) => a.status === "CANCELLED").length },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 flex items-center justify-center animate-pulse">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          </div>
          <p className="text-dark-400">Loading appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">My Appointments</h1>
          <p className="text-dark-400 mt-1">View and manage your appointments</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCalendar((s) => !s)}
            className="px-3 py-2 bg-dark-800/50 border border-dark-700/50 rounded-xl text-dark-300 hover:text-white hover:border-dark-600 transition-colors"
          >
            <Calendar className="w-4 h-4 inline-block mr-2" />
            Calendar
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
          <input
            type="text"
            placeholder="Search by doctor or hospital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>

        {/* Status Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className="flex items-center gap-2 px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-dark-300 hover:border-dark-600/50 transition-all"
          >
            <Filter className="w-4 h-4" />
            <span>{statusFilters.find((f) => f.value === statusFilter)?.label}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilterMenu ? "rotate-180" : ""}`} />
          </button>

          {showFilterMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowFilterMenu(false)} />
              <div className="absolute right-0 mt-2 w-48 bg-dark-800 border border-dark-700/50 rounded-xl shadow-xl z-20 overflow-hidden">
                {statusFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => {
                      setStatusFilter(filter.value);
                      setShowFilterMenu(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-dark-700/50 transition-colors ${
                      statusFilter === filter.value ? "bg-dark-700/50 text-white" : "text-dark-300"
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span className="text-xs text-dark-500">{filter.count}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Status Tabs (Desktop) */}
      <div className="hidden sm:flex items-center gap-2 p-1 bg-dark-800/30 rounded-xl w-fit">
        {statusFilters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setStatusFilter(filter.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              statusFilter === filter.value
                ? "bg-primary-600 text-white shadow-lg"
                : "text-dark-400 hover:text-white hover:bg-dark-700/50"
            }`}
          >
            {filter.label}
            <span className="ml-2 text-xs opacity-70">({filter.count})</span>
          </button>
        ))}
      </div>

      {/* Calendar (optional) */}
      {showCalendar && (
        <div className="mb-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1">
            <SmallCalendar
              appointments={appointments}
              onSelectDate={(d) => setSelectedDate(d)}
            />
          </div>
          <div className="lg:col-span-2">
            <div className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-4">
              <h3 className="text-white font-medium mb-2">{selectedDate ? `Appointments on ${selectedDate.toLocaleDateString()}` : 'Select a date'}</h3>
              <div className="space-y-3">
                {(selectedDate ? appointments.filter(a => {
                  if (!a.appointmentTime) return false;
                  const d = new Date(a.appointmentTime);
                  if (isNaN(d.getTime())) return false;
                  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).toDateString() === selectedDate.toDateString();
                }) : []).map(a => (
                  <div key={a.id} className="bg-dark-700/30 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-white">Dr. {a.doctorName || "Unknown"}</div>
                      <div className="text-dark-400 text-sm">{a.hospitalName || "Unknown"}</div>
                    </div>
                    <div className="text-dark-300 text-sm">{formatTime(a.appointmentTime)}</div>
                  </div>
                ))}
                {selectedDate && appointments.filter(a => {
                  if (!a.appointmentTime) return false;
                  const d = new Date(a.appointmentTime);
                  if (isNaN(d.getTime())) return false;
                  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).toDateString() === selectedDate.toDateString();
                }).length === 0 && (
                  <div className="text-dark-400">No appointments on this date</div>
                )}
                {!selectedDate && (
                  <div className="text-dark-400">Select a date from the calendar to see appointments</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Appointments List */}
      {filteredAppointments.length === 0 ? (
        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-12 text-center">
          <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CalendarX className="w-8 h-8 text-dark-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No appointments found</h3>
          <p className="text-dark-400 text-sm">
            {searchQuery || statusFilter !== "ALL"
              ? "Try adjusting your filters"
              : "You don't have any appointments yet"}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map((appointment) => {
            const statusConfig = getStatusConfig(appointment.status);
            const StatusIcon = statusConfig.icon;
            const isPast = new Date(appointment.appointmentTime) < new Date();
            const canCancel = appointment.status === "BOOKED" && !isPast;

            return (
              <div
                key={appointment.id}
                className={`group bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-5 hover:border-dark-600/50 transition-all duration-200 ${
                  appointment.status === "CANCELLED" ? "opacity-60" : ""
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Date Box */}
                  <div
                    className={`flex-shrink-0 w-20 h-20 rounded-xl flex flex-col items-center justify-center ${
                      appointment.status === "BOOKED" && !isPast
                        ? "bg-primary-600 text-white"
                        : "bg-dark-700 text-dark-300"
                    }`}
                  >
                    <span className="text-2xl font-bold leading-none">
                      {new Date(appointment.appointmentTime).getDate()}
                    </span>
                    <span className="text-xs uppercase font-medium mt-1">
                      {new Date(appointment.appointmentTime).toLocaleString("en-US", { month: "short" })}
                    </span>
                    <span className="text-[10px] opacity-70">
                      {new Date(appointment.appointmentTime).getFullYear()}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Stethoscope className="w-4 h-4 text-primary-400" />
                          <h3 className="font-semibold text-white">Dr. {appointment.doctorName}</h3>
                        </div>
                        <p className="text-sm text-dark-400">
                          {appointment.doctorSpecialization || "General Practice"}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-dark-400">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            <span>{formatTime(appointment.appointmentTime)}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4" />
                            <span className="truncate max-w-[200px]">{appointment.hospitalName}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(appointment.appointmentTime)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Status & Actions */}
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${statusConfig.className}`}
                        >
                          <StatusIcon className="w-3.5 h-3.5" />
                          {statusConfig.label}
                        </span>

                        {canCancel && (
                          <button
                            onClick={() => handleCancel(appointment.id)}
                            disabled={cancellingId === appointment.id}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-danger/10 hover:bg-danger/20 text-danger rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                          >
                            {cancellingId === appointment.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <X className="w-4 h-4" />
                            )}
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyAppointmentsPage;
