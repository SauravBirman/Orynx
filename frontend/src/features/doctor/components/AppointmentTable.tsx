import {
  Clock,
  User,
  Mail,
  CheckCircle2,
  XCircle,
  FileText,
  Loader2,
  CalendarX,
} from "lucide-react";
import type { DoctorAppointment } from "../types";

type Props = {
  appointments: DoctorAppointment[];
  onComplete: (id: number) => void;
  completingId: number | null;
};

const AppointmentTable = ({ appointments, onComplete, completingId }: Props) => {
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

  if (appointments.length === 0) {
    return (
      <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-12 text-center">
        <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <CalendarX className="w-8 h-8 text-dark-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">No appointments found</h3>
        <p className="text-dark-400 text-sm">Your appointments will appear here</p>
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
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Date & Time</th>
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Status</th>
              <th className="text-right p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700/30">
            {appointments.map((apt) => {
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
                            onClick={() => onComplete(apt.id)}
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
  );
};

export default AppointmentTable;
