import { useNavigate } from "react-router-dom";
import { UserPlus, Calendar, Users, ArrowRight } from "lucide-react";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Add Doctor",
      description: "Register a new doctor to your hospital",
      icon: <UserPlus size={24} />,
      path: "/hospital/doctors",
      gradient: "from-primary-500 to-primary-600",
      hoverGradient: "group-hover:from-primary-400 group-hover:to-primary-500",
    },
    {
      title: "Book Appointment",
      description: "Schedule a new patient appointment",
      icon: <Calendar size={24} />,
      path: "/hospital/appointments",
      gradient: "from-emerald-500 to-emerald-600",
      hoverGradient: "group-hover:from-emerald-400 group-hover:to-emerald-500",
    },
    {
      title: "View Patients",
      description: "Manage all registered patients",
      icon: <Users size={24} />,
      path: "/hospital/patients",
      gradient: "from-cyan-500 to-cyan-600",
      hoverGradient: "group-hover:from-cyan-400 group-hover:to-cyan-500",
    },
  ];

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
          <p className="text-sm text-dark-400">Common tasks at your fingertips</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={() => navigate(action.path)}
            className={`
              group relative overflow-hidden
              p-6 rounded-xl
              bg-dark-800/50 border border-dark-700/50
              hover:border-dark-600/50
              transition-all duration-300
              text-left
              hover:-translate-y-1
            `}
          >
            {/* Background Glow Effect */}
            <div
              className={`
                absolute inset-0 opacity-0 group-hover:opacity-100
                bg-gradient-to-br ${action.gradient}
                transition-opacity duration-300
              `}
              style={{ opacity: 0.05 }}
            />

            <div className="relative z-10">
              {/* Icon */}
              <div
                className={`
                  w-12 h-12 rounded-xl mb-4
                  bg-gradient-to-br ${action.gradient} ${action.hoverGradient}
                  flex items-center justify-center
                  text-white
                  transition-all duration-300
                  group-hover:scale-110 group-hover:shadow-lg
                `}
              >
                {action.icon}
              </div>

              {/* Content */}
              <h4 className="font-semibold text-white mb-1 group-hover:text-white transition-colors">
                {action.title}
              </h4>
              <p className="text-sm text-dark-400 group-hover:text-dark-300 transition-colors">
                {action.description}
              </p>

              {/* Arrow */}
              <div className="mt-4 flex items-center text-dark-500 group-hover:text-white transition-colors">
                <span className="text-sm font-medium">Get Started</span>
                <ArrowRight
                  size={16}
                  className="ml-2 transform group-hover:translate-x-1 transition-transform"
                />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
