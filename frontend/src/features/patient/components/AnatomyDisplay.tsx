import { Heart, Activity, Thermometer, Droplets } from "lucide-react";

const AnatomyDisplay = () => {
  const vitals = [
    {
      label: "Heart Rate",
      value: "72",
      unit: "bpm",
      icon: Heart,
      color: "text-healthcare-coral",
      bgColor: "bg-healthcare-coral/20",
      status: "normal",
    },
    {
      label: "Blood Pressure",
      value: "120/80",
      unit: "mmHg",
      icon: Activity,
      color: "text-primary-400",
      bgColor: "bg-primary-500/20",
      status: "normal",
    },
    {
      label: "Temperature",
      value: "98.6",
      unit: "°F",
      icon: Thermometer,
      color: "text-success",
      bgColor: "bg-success/20",
      status: "normal",
    },
    {
      label: "SpO2",
      value: "98",
      unit: "%",
      icon: Droplets,
      color: "text-healthcare-cyan",
      bgColor: "bg-healthcare-cyan/20",
      status: "normal",
    },
  ];

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-dark-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-healthcare-coral/20 flex items-center justify-center">
            <Heart className="w-5 h-5 text-healthcare-coral" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Health Vitals</h2>
            <p className="text-sm text-dark-400">Last updated: Today</p>
          </div>
        </div>
      </div>

      {/* Vitals Grid */}
      <div className="p-6 grid grid-cols-2 gap-4">
        {vitals.map((vital, index) => {
          const Icon = vital.icon;
          return (
            <div
              key={index}
              className="group p-4 rounded-xl bg-dark-700/30 border border-dark-700/50 hover:border-dark-600/50 transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-9 h-9 rounded-lg ${vital.bgColor} flex items-center justify-center`}
                >
                  <Icon className={`w-4 h-4 ${vital.color}`} />
                </div>
                <span className="text-sm text-dark-400">{vital.label}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className={`text-2xl font-bold ${vital.color}`}>
                  {vital.value}
                </span>
                <span className="text-sm text-dark-500">{vital.unit}</span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-success" />
                <span className="text-xs text-success capitalize">
                  {vital.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Health Overview */}
      <div className="px-6 pb-6">
        <div className="p-4 rounded-xl bg-gradient-to-r from-success/10 to-emerald-500/5 border border-success/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                Overall Health Status
              </p>
              <p className="text-xs text-dark-400">
                All vitals are within normal range
              </p>
            </div>
            <div className="ml-auto">
              <span className="text-2xl font-bold text-success">Good</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnatomyDisplay;
