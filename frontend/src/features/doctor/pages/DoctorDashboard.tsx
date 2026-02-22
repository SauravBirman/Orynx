import { useEffect, useState } from "react";
import {
  Calendar,
  Users,
  CheckCircle2,
  Clock,
  Loader2,
  Sun,
  Moon,
  CloudSun,
  Stethoscope,
  TrendingUp,
  Activity,
  FileText,
  ChevronRight,
} from "lucide-react";
import { jwtDecode } from "jwt-decode";
import type { DoctorAppointment, DoctorDashboardStats } from "../types";
import { getDoctorAppointments, getDoctorDashboardStats } from "../services/doctorService";

type DecodedToken = {
  sub: string;
  name?: string;
  role?: string;
};

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState<DoctorAppointment[]>([]);
  const [stats, setStats] = useState<DoctorDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  let userName = "Doctor";

  try {
    if (token) {
      const decoded = jwtDecode<DecodedToken>(token);
      userName = decoded?.name?.split(" ")[0] || "Doctor";
    }
  } catch {
    userName = "Doctor";
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) {
      return { text: "Good morning", icon: Sun };
    } else if (hour < 17) {
      return { text: "Good afternoon", icon: CloudSun };
    } else {
      return { text: "Good evening", icon: Moon };
    }
  };

  const greeting = getGreeting();
  const GreetingIcon = greeting.icon;

  const fetchData = async () => {
    try {
      const [apptData, statsData] = await Promise.all([
        getDoctorAppointments(),
        getDoctorDashboardStats(),
      ]);
      setAppointments(Array.isArray(apptData) ? apptData : []);
      setStats(statsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const todayAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.appointmentTime).toDateString();
    const today = new Date().toDateString();
    return aptDate === today && apt.status === "BOOKED";
  });

  const upcomingAppointments = appointments
    .filter((apt) => apt.status === "BOOKED" && new Date(apt.appointmentTime) > new Date())
    .sort((a, b) => new Date(a.appointmentTime).getTime() - new Date(b.appointmentTime).getTime())
    .slice(0, 5);

  const statsCards = [
    {
      title: "Today's Appointments",
      value: stats?.todayAppointments || todayAppointments.length,
      icon: Calendar,
      gradient: "from-primary-500 to-primary-600",
      bgGradient: "from-primary-500/20 to-primary-600/10",
      iconBg: "bg-primary-500/20",
    },
    {
      title: "Total Patients",
      value: stats?.totalAppointments || appointments.length,
      icon: Users,
      gradient: "from-accent-500 to-purple-600",
      bgGradient: "from-accent-500/20 to-purple-600/10",
      iconBg: "bg-accent-500/20",
    },
    {
      title: "Completed",
      value: stats?.completedAppointments || appointments.filter((a) => a.status === "COMPLETED").length,
      icon: CheckCircle2,
      gradient: "from-success to-emerald-600",
      bgGradient: "from-success/20 to-emerald-600/10",
      iconBg: "bg-success/20",
    },
    {
      title: "Pending",
      value: stats?.pendingAppointments || appointments.filter((a) => a.status === "BOOKED").length,
      icon: Clock,
      gradient: "from-warning to-amber-500",
      bgGradient: "from-warning/20 to-amber-500/10",
      iconBg: "bg-warning/20",
    },
  ];

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 flex items-center justify-center animate-pulse">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          </div>
          <p className="text-dark-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-dark-400 text-sm">
            <GreetingIcon className="w-4 h-4" />
            <span>{greeting.text}</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white">
            Welcome back, Dr. {userName}! 
            <span className="inline-block ml-2">👨‍⚕️</span>
          </h1>
          <p className="text-dark-400">
            You have {todayAppointments.length} appointments scheduled for today
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-dark-800/50 border border-dark-700/50 rounded-xl">
            <Activity className="w-4 h-4 text-success" />
            <span className="text-sm text-dark-300">Status:</span>
            <span className="text-sm font-medium text-success">Active</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="group relative bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-5 hover:border-dark-600/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${stat.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 bg-gradient-to-r ${stat.gradient} bg-clip-text`} style={{ color: `var(--tw-gradient-from)` }} />
                  </div>
                  <TrendingUp className="w-4 h-4 text-success" />
                </div>
                <div className="space-y-1">
                  <h3 className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                    {stat.value}
                  </h3>
                  <p className="text-sm text-dark-400 font-medium">{stat.title}</p>
                </div>
              </div>
              
              <div className={`absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r ${stat.gradient} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-300`} />
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2 bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-dark-700/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Upcoming Appointments</h2>
                  <p className="text-sm text-dark-400">{upcomingAppointments.length} scheduled</p>
                </div>
              </div>
              <a href="/doctor/appointments" className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors">
                View all
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="p-4">
            {upcomingAppointments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-dark-700/50 flex items-center justify-center mb-4">
                  <Calendar className="w-8 h-8 text-dark-500" />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">No Upcoming Appointments</h3>
                <p className="text-sm text-dark-400">New appointments will appear here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {upcomingAppointments.map((apt) => {
                  const isToday = new Date(apt.appointmentTime).toDateString() === new Date().toDateString();
                  return (
                    <div
                      key={apt.id}
                      className={`group p-4 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                        isToday
                          ? "bg-primary-500/10 border-primary-500/30 hover:border-primary-500/50"
                          : "bg-dark-700/30 border-dark-700/50 hover:border-dark-600/50"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          isToday ? "bg-primary-500 text-white" : "bg-dark-700 text-dark-300"
                        }`}>
                          <span className="text-lg font-bold">
                            {new Date(apt.appointmentTime).getDate()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-white">{apt.patientName}</h4>
                          <p className="text-sm text-dark-400">{apt.patientEmail}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-white">{formatTime(apt.appointmentTime)}</p>
                          {isToday && (
                            <span className="text-xs text-primary-400">Today</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <a
                href="/doctor/appointments"
                className="flex items-center gap-3 p-4 rounded-xl bg-dark-700/30 border border-dark-700/50 hover:border-primary-500/30 hover:bg-dark-700/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center group-hover:bg-primary-500/30 transition-colors">
                  <Calendar className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h4 className="font-medium text-white">View Appointments</h4>
                  <p className="text-xs text-dark-400">Manage your schedule</p>
                </div>
                <ChevronRight className="w-4 h-4 text-dark-500 ml-auto group-hover:text-primary-400 transition-colors" />
              </a>
              
              <a
                href="/doctor/records"
                className="flex items-center gap-3 p-4 rounded-xl bg-dark-700/30 border border-dark-700/50 hover:border-accent-500/30 hover:bg-dark-700/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-500/20 flex items-center justify-center group-hover:bg-accent-500/30 transition-colors">
                  <FileText className="w-5 h-5 text-accent-400" />
                </div>
                <div>
                  <h4 className="font-medium text-white">Create Record</h4>
                  <p className="text-xs text-dark-400">Add medical record</p>
                </div>
                <ChevronRight className="w-4 h-4 text-dark-500 ml-auto group-hover:text-accent-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Doctor Info Card */}
          <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
            <div className="h-16 bg-gradient-to-r from-primary-600 via-accent-600 to-healthcare-cyan" />
            <div className="p-6 -mt-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xl font-bold border-4 border-dark-800 mb-4">
                <Stethoscope className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Dr. {userName}</h3>
              <p className="text-sm text-dark-400">Healthcare Professional</p>
              <div className="mt-4 pt-4 border-t border-dark-700/50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-dark-400">Status</span>
                  <span className="flex items-center gap-1.5 text-success">
                    <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
