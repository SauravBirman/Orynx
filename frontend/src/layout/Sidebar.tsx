import { Link, useNavigate, useLocation } from "react-router-dom";
import { decodeToken } from "../shared/utils/jwt";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  FileText,
  LogOut,
  Heart,
  Building2,
  UserCircle,
  ChevronRight,
} from "lucide-react";

type NavItem = {
  label: string;
  path: string;
  icon: React.ReactNode;
};

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const role = token ? decodeToken(token).role : null;

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  const hospitalNavItems: NavItem[] = [
    { label: "Dashboard", path: "/hospital/dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "Doctors", path: "/hospital/doctors", icon: <Stethoscope size={20} /> },
    { label: "Patients", path: "/hospital/patients", icon: <Users size={20} /> },
    { label: "Appointments", path: "/hospital/appointments", icon: <Calendar size={20} /> },
  ];

  const doctorNavItems: NavItem[] = [
    { label: "Dashboard", path: "/doctor/dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "Appointments", path: "/doctor/appointments", icon: <Calendar size={20} /> },
  ];

  const patientNavItems: NavItem[] = [
    { label: "Dashboard", path: "/patient/dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "My Appointments", path: "/patient/appointments", icon: <Calendar size={20} /> },
    { label: "Medical Records", path: "/patient/records", icon: <FileText size={20} /> },
  ];

  const navItems =
    role === "HOSPITAL_ADMIN"
      ? hospitalNavItems
      : role === "DOCTOR"
      ? doctorNavItems
      : role === "PATIENT"
      ? patientNavItems
      : [];

  const roleConfig = {
    HOSPITAL_ADMIN: { label: "Hospital Admin", icon: <Building2 size={16} />, color: "text-cyan-400" },
    DOCTOR: { label: "Doctor", icon: <Stethoscope size={16} />, color: "text-emerald-400" },
    PATIENT: { label: "Patient", icon: <UserCircle size={16} />, color: "text-violet-400" },
  };

  const currentRole = role ? roleConfig[role as keyof typeof roleConfig] : null;

  return (
    <aside className="w-72 bg-dark-900/50 backdrop-blur-xl border-r border-dark-700/50 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-dark-700/50">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-all duration-300">
            <Heart size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">HealthCare</h1>
            <p className="text-xs text-dark-400">Management System</p>
          </div>
        </Link>
      </div>

      {/* Role Badge */}
      {currentRole && (
        <div className="px-6 py-4 border-b border-dark-700/50">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-800/50 border border-dark-700/50">
            <span className={currentRole.color}>{currentRole.icon}</span>
            <span className="text-sm text-dark-300">{currentRole.label}</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        <p className="px-3 py-2 text-xs font-semibold text-dark-500 uppercase tracking-wider">
          Menu
        </p>
        
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl
              transition-all duration-200 group relative
              ${
                isActive(item.path)
                  ? "bg-primary-500/10 text-primary-400 border border-primary-500/20"
                  : "text-dark-400 hover:text-white hover:bg-dark-800/50 border border-transparent"
              }
            `}
          >
            <span className={`transition-colors duration-200 ${isActive(item.path) ? "text-primary-400" : "group-hover:text-white"}`}>
              {item.icon}
            </span>
            <span className="font-medium">{item.label}</span>
            
            {isActive(item.path) && (
              <ChevronRight size={16} className="ml-auto text-primary-400" />
            )}
            
            {/* Active indicator */}
            {isActive(item.path) && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-500 rounded-r-full" />
            )}
          </Link>
        ))}
      </nav>

      {/* User Section & Logout */}
      <div className="p-4 border-t border-dark-700/50">
        <button
          onClick={logout}
          className="
            w-full flex items-center justify-center gap-2
            px-4 py-3 rounded-xl
            bg-red-500/10 text-red-400 border border-red-500/20
            hover:bg-red-500/20 hover:border-red-500/30
            transition-all duration-200
            font-medium
          "
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
