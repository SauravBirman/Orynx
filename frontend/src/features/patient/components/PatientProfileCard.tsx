import { User, Mail, Phone, Shield, Edit3, Settings, ChevronRight } from "lucide-react";
import { jwtDecode } from "jwt-decode";

type DecodedToken = {
  sub: string;
  name?: string;
  role?: string;
};

const PatientProfileCard = () => {
  const token = localStorage.getItem("token");
  let decoded: DecodedToken | null = null;

  try {
    if (token) {
      decoded = jwtDecode<DecodedToken>(token);
    }
  } catch {
    decoded = null;
  }

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const quickActions = [
    { icon: Edit3, label: "Edit Profile", href: "#" },
    { icon: Settings, label: "Settings", href: "#" },
    { icon: Shield, label: "Privacy", href: "#" },
  ];

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
      {/* Header with gradient */}
      <div className="h-24 bg-gradient-to-r from-primary-600 via-accent-600 to-healthcare-coral relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30" />
      </div>

      {/* Avatar */}
      <div className="relative px-6 pb-4">
        <div className="absolute -top-10 left-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold border-4 border-dark-800 shadow-xl">
            {decoded?.name?.charAt(0)?.toUpperCase() || user?.name?.charAt(0)?.toUpperCase() || "P"}
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-dark-800 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>

        {/* User Info */}
        <div className="pt-12">
          <h3 className="text-xl font-bold text-white mb-1">
            {decoded?.name || user?.name || "Patient"}
          </h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary-500/20 text-primary-400 border border-primary-500/30">
            <User className="w-3 h-3" />
            Patient
          </span>
        </div>
      </div>

      {/* Contact Info */}
      <div className="px-6 py-4 border-t border-dark-700/50">
        <h4 className="text-xs font-medium text-dark-400 uppercase tracking-wider mb-3">
          Contact Information
        </h4>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-dark-700/50 flex items-center justify-center">
              <Mail className="w-4 h-4 text-primary-400" />
            </div>
            <div>
              <p className="text-xs text-dark-400">Email</p>
              <p className="text-sm text-white truncate max-w-[180px]">
                {decoded?.sub || user?.email || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-dark-700/50 flex items-center justify-center">
              <Phone className="w-4 h-4 text-accent-400" />
            </div>
            <div>
              <p className="text-xs text-dark-400">Phone</p>
              <p className="text-sm text-white">
                {user?.mobile || "Not provided"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-dark-700/50 flex items-center justify-center">
              <Shield className="w-4 h-4 text-healthcare-coral" />
            </div>
            <div>
              <p className="text-xs text-dark-400">Health ID</p>
              <p className="text-sm text-white font-mono">
                {user?.healthId || "Not assigned"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-4 border-t border-dark-700/50">
        <h4 className="text-xs font-medium text-dark-400 uppercase tracking-wider mb-3">
          Quick Actions
        </h4>
        <div className="space-y-2">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-dark-700/50 transition-colors duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-dark-400 group-hover:text-primary-400 transition-colors" />
                  <span className="text-sm text-dark-200 group-hover:text-white transition-colors">
                    {action.label}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-dark-500 group-hover:text-dark-300 transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PatientProfileCard;
