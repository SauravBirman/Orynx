import { useLocation } from "react-router-dom";
import { Bell, Search, Settings, Menu } from "lucide-react";
import { decodeToken } from "../shared/utils/jwt";

export default function Navbar() {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const decoded = token ? decodeToken(token) : null;

  // Generate page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    
    if (path.includes("/dashboard")) return "Dashboard";
    if (path.includes("/doctors")) return "Doctors";
    if (path.includes("/patients")) return "Patients";
    if (path.includes("/appointments")) return "Appointments";
    if (path.includes("/records")) return "Medical Records";
    
    return "Dashboard";
  };

  // Generate breadcrumb
  const getBreadcrumb = () => {
    const path = location.pathname;
    const segments = path.split("/").filter(Boolean);
    
    return segments.map((segment) => 
      segment.charAt(0).toUpperCase() + segment.slice(1)
    ).join(" / ");
  };

  return (
    <header className="h-16 border-b border-dark-700/50 bg-dark-900/50 backdrop-blur-xl sticky top-0 z-40">
      <div className="h-full px-6 flex items-center justify-between gap-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button (hidden on desktop) */}
          <button className="lg:hidden p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-800/50 transition-colors">
            <Menu size={20} />
          </button>
          
          {/* Page Info */}
          <div>
            <h1 className="text-lg font-semibold text-white">
              {getPageTitle()}
            </h1>
            <p className="text-xs text-dark-400 hidden sm:block">
              {getBreadcrumb()}
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Search Bar */}
          <div className="hidden md:flex items-center relative">
            <Search size={16} className="absolute left-3 text-dark-400" />
            <input
              type="text"
              placeholder="Search..."
              className="
                w-64 pl-10 pr-4 py-2
                bg-dark-800/50 border border-dark-700/50 rounded-xl
                text-sm text-white placeholder-dark-400
                focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20
                transition-all duration-200
              "
            />
          </div>

          {/* Notification Button */}
          <button className="
            relative p-2.5 rounded-xl
            text-dark-400 hover:text-white
            bg-dark-800/50 border border-dark-700/50
            hover:bg-dark-700/50 hover:border-dark-600/50
            transition-all duration-200
          ">
            <Bell size={18} />
            {/* Notification Badge */}
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Settings Button */}
          <button className="
            p-2.5 rounded-xl
            text-dark-400 hover:text-white
            bg-dark-800/50 border border-dark-700/50
            hover:bg-dark-700/50 hover:border-dark-600/50
            transition-all duration-200
          ">
            <Settings size={18} />
          </button>

          {/* User Avatar */}
          <div className="flex items-center gap-3 ml-2 pl-4 border-l border-dark-700/50">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-white">
                {decoded?.sub?.split("@")[0] || "User"}
              </p>
              <p className="text-xs text-dark-400">
                {decoded?.role?.replace("_", " ") || "Guest"}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-primary-500/20">
              {decoded?.sub?.charAt(0).toUpperCase() || "U"}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
