import { Calendar, FileText, Heart, Activity, TrendingUp } from "lucide-react";
import type { PatientAppointment, PatientMedicalRecord } from "../types";

type Props = {
  appointments: PatientAppointment[];
  records: PatientMedicalRecord[];
};

const PatientStatsCards = ({ appointments, records }: Props) => {
  const upcoming = appointments.filter(
    (a) => a.status === "BOOKED" && new Date(a.appointmentTime) > new Date()
  ).length;

  const completed = appointments.filter((a) => a.status === "COMPLETED").length;

  const stats = [
    {
      title: "Upcoming Appointments",
      value: upcoming,
      icon: Calendar,
      gradient: "from-primary-500 to-primary-600",
      bgGradient: "from-primary-500/20 to-primary-600/10",
      iconBg: "bg-primary-500/20",
      trend: upcoming > 0 ? "Scheduled" : "None scheduled",
      trendPositive: upcoming > 0,
    },
    {
      title: "Completed Visits",
      value: completed,
      icon: Activity,
      gradient: "from-success to-emerald-600",
      bgGradient: "from-success/20 to-emerald-600/10",
      iconBg: "bg-success/20",
      trend: "+2 this month",
      trendPositive: true,
    },
    {
      title: "Medical Records",
      value: records.length,
      icon: FileText,
      gradient: "from-accent-500 to-purple-600",
      bgGradient: "from-accent-500/20 to-purple-600/10",
      iconBg: "bg-accent-500/20",
      trend: "All secure",
      trendPositive: true,
    },
    {
      title: "Health Score",
      value: "92%",
      icon: Heart,
      gradient: "from-healthcare-coral to-rose-500",
      bgGradient: "from-healthcare-coral/20 to-rose-500/10",
      iconBg: "bg-healthcare-coral/20",
      trend: "Excellent",
      trendPositive: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="group relative bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-5 hover:border-dark-600/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl ${stat.iconBg} flex items-center justify-center`}
                >
                  <Icon
                    className={`w-6 h-6 bg-gradient-to-r ${stat.gradient} bg-clip-text`}
                    style={{
                      color: "var(--tw-gradient-from)",
                    }}
                  />
                </div>
                <div
                  className={`flex items-center gap-1 text-xs ${
                    stat.trendPositive ? "text-success" : "text-dark-400"
                  }`}
                >
                  {stat.trendPositive && <TrendingUp className="w-3 h-3" />}
                  <span>{stat.trend}</span>
                </div>
              </div>

              <div className="space-y-1">
                <h3
                  className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                >
                  {stat.value}
                </h3>
                <p className="text-sm text-dark-400 font-medium">{stat.title}</p>
              </div>
            </div>

            <div
              className={`absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r ${stat.gradient} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-300`}
            />
          </div>
        );
      })}
    </div>
  );
};

export default PatientStatsCards;
