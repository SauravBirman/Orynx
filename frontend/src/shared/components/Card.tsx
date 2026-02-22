import React from "react";

type CardVariant = "default" | "glass" | "gradient" | "bordered" | "elevated";

type Props = {
  children: React.ReactNode;
  className?: string;
  variant?: CardVariant;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  onClick?: () => void;
};

const Card = ({
  children,
  className = "",
  variant = "default",
  hover = false,
  padding = "md",
  onClick,
}: Props) => {
  const baseStyles = `
    rounded-2xl
    transition-all duration-300 ease-out
  `;

  const paddingStyles = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  const variantStyles = {
    default: `
      bg-dark-800/50 backdrop-blur-sm
      border border-dark-700/50
    `,
    glass: `
      bg-dark-800/30 backdrop-blur-xl
      border border-white/10
      shadow-glass
    `,
    gradient: `
      bg-gradient-to-br from-dark-800/80 to-dark-900/80
      border border-dark-700/50
      backdrop-blur-sm
    `,
    bordered: `
      bg-dark-800/50
      border-2 border-dark-600
    `,
    elevated: `
      bg-dark-800
      shadow-xl shadow-black/20
      border border-dark-700/30
    `,
  };

  const hoverStyles = hover
    ? `
      cursor-pointer
      hover:border-dark-600/70
      hover:bg-dark-800/70
      hover:-translate-y-1
      hover:shadow-lg hover:shadow-black/20
    `
    : "";

  return (
    <div
      onClick={onClick}
      className={`
        ${baseStyles}
        ${paddingStyles[padding]}
        ${variantStyles[variant]}
        ${hoverStyles}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

// Sub-components for structured card layouts
export const CardHeader = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`mb-4 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <h3 className={`text-lg font-semibold text-white ${className}`}>
    {children}
  </h3>
);

export const CardDescription = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <p className={`text-sm text-dark-400 mt-1 ${className}`}>
    {children}
  </p>
);

export const CardContent = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={className}>
    {children}
  </div>
);

export const CardFooter = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`mt-4 pt-4 border-t border-dark-700/50 ${className}`}>
    {children}
  </div>
);

export default Card;
