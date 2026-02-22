import type { Appointment } from "../types";
import { Calendar, Eye, X, Clock, User, Building2, CalendarX, Loader2 } from "lucide-react";

type Props = {
  appointments: Appointment[];
  loading?: boolean;
  onCancel?: (id: number) => Promise<void> | void;
  onView?: (a: Appointment) => void;
};

const statusClasses = (status: string) => {
  switch (status) {
    case "BOOKED":
      return "bg-primary-500/20 text-primary-400 border-primary-500/30";
    case "COMPLETED":
      return "bg-success/20 text-success border-success/30";
    case "CANCELLED":
      return "bg-danger/20 text-danger border-danger/30";
    default:
      return "bg-dark-600/50 text-dark-400 border-dark-600";
  }
};

const AppointmentTable = ({ appointments, loading, onCancel, onView }: Props) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (loading) {
    return (
      <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-12">
        <div className="flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-8 h-8 text-primary-400 animate-spin" />
          <p className="text-dark-400">Loading appointments...</p>
        </div>
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-12 text-center">
        <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <CalendarX className="w-8 h-8 text-dark-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">No appointments found</h3>
        <p className="text-dark-400 text-sm">Appointments will appear here once scheduled</p>
      </div>
    );
  }

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700/50">
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Patient</th>
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Doctor</th>
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Date & Time</th>
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Status</th>
              <th className="text-right p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700/30">
            {appointments.map((appointment) => (
              <tr key={appointment.id} className="hover:bg-dark-700/30 transition-colors duration-200">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold text-sm">
                      {appointment.patientName?.charAt(0)?.toUpperCase() || "P"}
                    </div>
                    <div>
                      <p className="font-medium text-white">{appointment.patientName || "Unknown"}</p>
                      <p className="text-xs text-dark-400">ID: #{appointment.patientId}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-primary-400" />
                    <span className="text-dark-200">{appointment.doctorName || "Unassigned"}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-dark-700 flex flex-col items-center justify-center">
                      <span className="text-sm font-bold text-white leading-none">
                        {new Date(appointment.appointmentTime).getDate()}
                      </span>
                      <span className="text-[10px] text-dark-400 uppercase">
                        {new Date(appointment.appointmentTime).toLocaleString("en-US", { month: "short" })}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-white">{formatTime(appointment.appointmentTime)}</p>
                      <p className="text-xs text-dark-400">{formatDate(appointment.appointmentTime)}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusClasses(appointment.status)}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      appointment.status === "BOOKED" ? "bg-primary-400" :
                      appointment.status === "COMPLETED" ? "bg-success" :
                      appointment.status === "CANCELLED" ? "bg-danger" : "bg-dark-500"
                    }`} />
                    {appointment.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-2">
                    {onView && (
                      <button
                        onClick={() => onView(appointment)}
                        className="p-2 hover:bg-dark-700/50 rounded-lg transition-colors text-dark-400 hover:text-primary-400"
                        title="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                    {onCancel && appointment.status === "BOOKED" && (
                      <button
                        onClick={() => onCancel(appointment.id)}
                        className="p-2 hover:bg-danger/20 rounded-lg transition-colors text-dark-400 hover:text-danger"
                        title="Cancel appointment"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentTable;
