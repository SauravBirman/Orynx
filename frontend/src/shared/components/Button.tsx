import React from "react";
import type { LucideIcon } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "outline" | "success";
type ButtonSize = "sm" | "md" | "lg";

type Props = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  type = "button",
  className = "",
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = "left",
  fullWidth = false,
}: Props) => {
  const baseStyles = `
    relative inline-flex items-center justify-center gap-2
    font-medium rounded-xl
    transition-all duration-200 ease-out
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    active:scale-[0.98]
  `;

  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const variantStyles = {
    primary: `
      bg-gradient-to-r from-mossy-500 to-mossy-200
      hover:from-mossy-200 hover:to-mossy-50
      text-white shadow-lg shadow-mossy-500/25
      hover:shadow-xl hover:shadow-mossy-500/30
      focus:ring-mossy-500
    `,
    secondary: `
      bg-dark-700/50 border border-dark-600
      hover:bg-dark-600/50 hover:border-dark-500
      text-dark-100
      focus:ring-dark-500
    `,
    danger: `
      bg-gradient-to-r from-red-600 to-red-500
      hover:from-red-500 hover:to-red-400
      text-white shadow-lg shadow-red-500/25
      hover:shadow-xl hover:shadow-red-500/30
      focus:ring-red-500
    `,
    ghost: `
      bg-transparent hover:bg-dark-800/50
      text-dark-300 hover:text-white
      focus:ring-dark-500
    `,
    outline: `
      bg-transparent border border-primary-500/50
      text-primary-400 hover:bg-primary-500/10
      hover:border-primary-500
      focus:ring-primary-500
    `,
    success: `
      bg-gradient-to-r from-emerald-600 to-emerald-500
      hover:from-emerald-500 hover:to-emerald-400
      text-white shadow-lg shadow-emerald-500/25
      hover:shadow-xl hover:shadow-emerald-500/30
      focus:ring-emerald-500
    `,
  };

  const iconSizeMap = {
    sm: 14,
    md: 16,
    lg: 18,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseStyles}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === "left" && (
            <Icon size={iconSizeMap[size]} className="shrink-0" />
          )}
          {children}
          {Icon && iconPosition === "right" && (
            <Icon size={iconSizeMap[size]} className="shrink-0" />
          )}
        </>
      )}
    </button>
  );
};

export default Button;
