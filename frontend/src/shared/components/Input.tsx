import React from "react";
import type { LucideIcon } from "lucide-react";

type InputSize = "sm" | "md" | "lg";

type Props = {
  label?: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  size?: InputSize;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  className?: string;
  name?: string;
};

const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  helperText,
  disabled = false,
  required = false,
  size = "md",
  icon: Icon,
  iconPosition = "left",
  className = "",
  name,
}: Props) => {
  const sizeStyles = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-sm",
    lg: "px-4 py-3.5 text-base",
  };

  const iconSizeMap = {
    sm: 14,
    md: 16,
    lg: 18,
  };

  const baseInputStyles = `
    w-full bg-dark-800/50 
    border rounded-xl
    text-white placeholder-dark-400
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-dark-900
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const normalBorderStyles = `
    border-dark-700
    focus:border-primary-500/50 focus:ring-primary-500/20
    hover:border-dark-600
  `;

  const errorBorderStyles = `
    border-red-500/50
    focus:border-red-500 focus:ring-red-500/20
  `;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-dark-300 flex items-center gap-1">
          {label}
          {required && <span className="text-red-400">*</span>}
        </label>
      )}
      
      <div className="relative">
        {Icon && iconPosition === "left" && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400">
            <Icon size={iconSizeMap[size]} />
          </div>
        )}
        
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`
            ${baseInputStyles}
            ${sizeStyles[size]}
            ${error ? errorBorderStyles : normalBorderStyles}
            ${Icon && iconPosition === "left" ? "pl-11" : ""}
            ${Icon && iconPosition === "right" ? "pr-11" : ""}
          `}
        />
        
        {Icon && iconPosition === "right" && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400">
            <Icon size={iconSizeMap[size]} />
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
      
      {helperText && !error && (
        <p className="text-xs text-dark-400">{helperText}</p>
      )}
    </div>
  );
};

export default Input;
