import { useEffect, useState } from "react";
import {
  Search,
  Filter,
  Clock,
  CheckCircle2,
  XCircle,
  User,
  Mail,
  Loader2,
  ChevronDown,
  CalendarX,
  FileText,
} from "lucide-react";
import type { DoctorAppointment } from "../types";
import { getDoctorAppointments, completeAppointment } from "../services/doctorService";

type StatusFilter = "ALL" | "BOOKED" | "COMPLETED" | "CANCELLED";

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState<DoctorAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [completingId, setCompletingId] = useState<number | null>(null);

  const fetchAppointments = async () => {
    try {
      const data = await getDoctorAppointments();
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

  const handleComplete = async (id: number) => {
    setCompletingId(id);
    try {
      await completeAppointment(id);
      await fetchAppointments();
    } catch (err) {
      console.error(err);
      alert("Failed to complete appointment");
    } finally {
      setCompletingId(null);
    }
  };

  const filteredAppointments = appointments
    .filter((apt) => {
      const matchesSearch =
        apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.patientEmail.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "ALL" || apt.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort(
      (a, b) =>
        new Date(a.appointmentTime).getTime() - new Date(b.appointmentTime).getTime()
    );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getStatusConfig = (status: DoctorAppointment["status"]) => {
    switch (status) {
      case "BOOKED":
        return {
          label: "Scheduled",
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
    { value: "BOOKED", label: "Scheduled", count: appointments.filter((a) => a.status === "BOOKED").length },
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
      <div>
        <h1 className="text-3xl font-bold text-white">Appointments</h1>
        <p className="text-dark-400 mt-1">Manage your patient appointments</p>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
          <input
            type="text"
            placeholder="Search by patient name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>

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

      {/* Status Tabs */}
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
        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-700/50">
                  <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Patient</th>
                  <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Date & Time</th>
                  <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Status</th>
                  <th className="text-right p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700/30">
                {filteredAppointments.map((apt) => {
                  const statusConfig = getStatusConfig(apt.status);
                  const StatusIcon = statusConfig.icon;
                  const isPast = new Date(apt.appointmentTime) < new Date();
                  const canComplete = apt.status === "BOOKED";

                  return (
                    <tr key={apt.id} className="hover:bg-dark-700/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold text-sm">
                            {apt.patientName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <User className="w-3.5 h-3.5 text-dark-400" />
                              <span className="font-medium text-white">{apt.patientName}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <Mail className="w-3.5 h-3.5 text-dark-500" />
                              <span className="text-sm text-dark-400">{apt.patientEmail}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center ${
                            !isPast && apt.status === "BOOKED" ? "bg-primary-600 text-white" : "bg-dark-700 text-dark-400"
                          }`}>
                            <span className="text-sm font-bold leading-none">
                              {new Date(apt.appointmentTime).getDate()}
                            </span>
                            <span className="text-[10px] uppercase">
                              {new Date(apt.appointmentTime).toLocaleString("en-US", { month: "short" })}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-white">{formatTime(apt.appointmentTime)}</p>
                            <p className="text-sm text-dark-400">{formatDate(apt.appointmentTime)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${statusConfig.className}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {statusConfig.label}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          {canComplete && (
                            <>
                              <button
                                onClick={() => handleComplete(apt.id)}
                                disabled={completingId === apt.id}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-success/10 hover:bg-success/20 text-success rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                              >
                                {completingId === apt.id ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="w-4 h-4" />
                                )}
                                Complete
                              </button>
                              <a
                                href={`/doctor/records?appointmentId=${apt.id}`}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-500/10 hover:bg-primary-500/20 text-primary-400 rounded-lg text-sm font-medium transition-colors"
                              >
                                <FileText className="w-4 h-4" />
                                Add Record
                              </a>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentsPage;
