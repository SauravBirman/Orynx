import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

type Props = {
  title: string;
  value: number | string;
  icon?: LucideIcon;
  iconColor?: string;
  trend?: {
    value: number;
    label: string;
    isPositive?: boolean;
  };
  variant?: "default" | "primary" | "success" | "warning" | "danger";
};

const StatsCard = ({
  title,
  value,
  icon: Icon,
  iconColor = "text-primary-400",
  trend,
  variant = "default",
}: Props) => {
  const variantStyles = {
    default: {
      bg: "bg-dark-800/50",
      border: "border-dark-700/50",
      iconBg: "bg-dark-700/50",
    },
    primary: {
      bg: "bg-gradient-to-br from-primary-500/10 to-primary-600/5",
      border: "border-primary-500/20",
      iconBg: "bg-primary-500/20",
    },
    success: {
      bg: "bg-gradient-to-br from-emerald-500/10 to-emerald-600/5",
      border: "border-emerald-500/20",
      iconBg: "bg-emerald-500/20",
    },
    warning: {
      bg: "bg-gradient-to-br from-amber-500/10 to-amber-600/5",
      border: "border-amber-500/20",
      iconBg: "bg-amber-500/20",
    },
    danger: {
      bg: "bg-gradient-to-br from-red-500/10 to-red-600/5",
      border: "border-red-500/20",
      iconBg: "bg-red-500/20",
    },
  };

  const styles = variantStyles[variant];

  return (
    <div
      className={`
        ${styles.bg} ${styles.border}
        p-6 rounded-2xl border
        backdrop-blur-sm
        transition-all duration-300
        hover:border-dark-600/70 hover:-translate-y-0.5
        group
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-dark-400 text-sm font-medium mb-2">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          
          {/* Trend Indicator */}
          {trend && (
            <div className="flex items-center gap-1.5 mt-3">
              {trend.isPositive === true && (
                <TrendingUp size={14} className="text-emerald-400" />
              )}
              {trend.isPositive === false && (
                <TrendingDown size={14} className="text-red-400" />
              )}
              {trend.isPositive === undefined && (
                <Minus size={14} className="text-dark-400" />
              )}
              <span
                className={`text-xs font-medium ${
                  trend.isPositive === true
                    ? "text-emerald-400"
                    : trend.isPositive === false
                    ? "text-red-400"
                    : "text-dark-400"
                }`}
              >
                {trend.value > 0 ? "+" : ""}
                {trend.value}%
              </span>
              <span className="text-xs text-dark-500">{trend.label}</span>
            </div>
          )}
        </div>

        {/* Icon */}
        {Icon && (
          <div
            className={`
              ${styles.iconBg}
              w-12 h-12 rounded-xl
              flex items-center justify-center
              transition-transform duration-300
              group-hover:scale-110
            `}
          >
            <Icon size={24} className={iconColor} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
