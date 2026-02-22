import {
  Calendar,
  Clock,
  MapPin,
  Stethoscope,
  ChevronRight,
  CalendarX,
} from "lucide-react";
import type { PatientAppointment } from "../types";

type Props = {
  appointments: PatientAppointment[];
};

const UpcomingAppointmentsCard = ({ appointments }: Props) => {
  const upcomingAppointments = appointments
    .filter(
      (a) => a.status === "BOOKED" && new Date(a.appointmentTime) > new Date()
    )
    .sort(
      (a, b) =>
        new Date(a.appointmentTime).getTime() -
        new Date(b.appointmentTime).getTime()
    )
    .slice(0, 4);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-dark-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">
                Upcoming Appointments
              </h2>
              <p className="text-sm text-dark-400">
                {upcomingAppointments.length} scheduled
              </p>
            </div>
          </div>
          <button className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors">
            View all
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {upcomingAppointments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-dark-700/50 flex items-center justify-center mb-4">
              <CalendarX className="w-8 h-8 text-dark-500" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">
              No Upcoming Appointments
            </h3>
            <p className="text-sm text-dark-400 max-w-[250px]">
              You don't have any scheduled appointments. Book one to get
              started!
            </p>
            <button className="mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
              Book Appointment
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingAppointments.map((appointment) => {
              const isToday =
                formatDate(appointment.appointmentTime) === "Today";
              return (
                <div
                  key={appointment.id}
                  className={`group relative p-4 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                    isToday
                      ? "bg-primary-500/10 border-primary-500/30 hover:border-primary-500/50"
                      : "bg-dark-700/30 border-dark-700/50 hover:border-dark-600/50 hover:bg-dark-700/50"
                  }`}
                >
                  {/* Today indicator */}
                  {isToday && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 bg-primary-500 text-white text-[10px] font-bold uppercase rounded-full animate-pulse">
                        Today
                      </span>
                    </div>
                  )}

                  <div className="flex gap-4">
                    {/* Date Box */}
                    <div
                      className={`flex-shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center ${
                        isToday
                          ? "bg-primary-500 text-white"
                          : "bg-dark-700 text-dark-300"
                      }`}
                    >
                      <span className="text-lg font-bold leading-none">
                        {new Date(appointment.appointmentTime).getDate()}
                      </span>
                      <span className="text-[10px] uppercase font-medium">
                        {new Date(appointment.appointmentTime).toLocaleString(
                          "en-US",
                          { month: "short" }
                        )}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Stethoscope className="w-4 h-4 text-primary-400" />
                        <h4 className="font-medium text-white truncate">
                          Dr. {appointment.doctorName}
                        </h4>
                      </div>
                      <p className="text-sm text-dark-400 mb-2">
                        {appointment.doctorSpecialization || "General Practice"}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs text-dark-400">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatTime(appointment.appointmentTime)}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate max-w-[120px]">
                            {appointment.hospitalName}
                          </span>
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
    </div>
  );
};

export default UpcomingAppointmentsCard;
