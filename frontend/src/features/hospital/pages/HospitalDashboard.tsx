import { useEffect, useState } from "react";
import StatsCard from "../components/StatsCards";
import QuickActions from "../components/QuickActions";
import { getStats } from "../services/hospitalService";
import { Stethoscope, Users, Calendar, Clock, Activity, TrendingUp } from "lucide-react";

const HospitalDashboard = () => {
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    getStats()
      .then((data) => {
        if (mounted) setStats(data);
      })
      .catch((err) => {
        console.error("Failed to load hospital stats:", err);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-dark-400">
            Here's what's happening at your hospital today
          </p>
        </div>
        
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <Activity size={16} className="text-emerald-400" />
          <span className="text-sm text-emerald-400 font-medium">System Online</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Doctors"
          value={loading ? "..." : stats.totalDoctors}
          icon={Stethoscope}
          iconColor="text-primary-400"
          variant="primary"
          trend={{ value: 12, label: "vs last month", isPositive: true }}
        />
        <StatsCard
          title="Total Patients"
          value={loading ? "..." : stats.totalPatients}
          icon={Users}
          iconColor="text-cyan-400"
          variant="default"
          trend={{ value: 8, label: "vs last month", isPositive: true }}
        />
        <StatsCard
          title="Today's Appointments"
          value={loading ? "..." : stats.todayAppointments}
          icon={Calendar}
          iconColor="text-emerald-400"
          variant="success"
          trend={{ value: 5, label: "vs yesterday", isPositive: true }}
        />
        <StatsCard
          title="Pending Appointments"
          value={loading ? "..." : stats.pendingAppointments}
          icon={Clock}
          iconColor="text-amber-400"
          variant="warning"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Overview */}
        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Performance</h3>
              <p className="text-sm text-dark-400">This month's overview</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <TrendingUp size={18} />
              <span className="text-sm font-medium">+23%</span>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: "Patient Satisfaction", value: 92, color: "bg-emerald-500" },
              { label: "Appointment Completion", value: 88, color: "bg-primary-500" },
              { label: "Doctor Availability", value: 76, color: "bg-cyan-500" },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-dark-300">{item.label}</span>
                  <span className="text-white font-medium">{item.value}%</span>
                </div>
                <div className="h-2 bg-dark-700/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Info Cards */}
        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Quick Info</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Active Doctors", value: stats.totalDoctors, icon: Stethoscope, color: "text-primary-400" },
              { label: "New Today", value: 12, icon: Users, color: "text-emerald-400" },
              { label: "In Progress", value: 8, icon: Activity, color: "text-amber-400" },
              { label: "Completed", value: 45, icon: Calendar, color: "text-cyan-400" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-dark-700/30 border border-dark-600/30 hover:border-dark-500/50 transition-colors"
              >
                <item.icon size={20} className={`${item.color} mb-2`} />
                <p className="text-2xl font-bold text-white">{loading ? "..." : item.value}</p>
                <p className="text-xs text-dark-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalDashboard;
