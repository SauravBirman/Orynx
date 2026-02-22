import React from "react";

type Props = {
  headers: string[];
  children: React.ReactNode;
  className?: string;
  loading?: boolean;
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
};

const Table = ({
  headers,
  children,
  className = "",
  loading = false,
  emptyMessage = "No data available",
  emptyIcon,
}: Props) => {
  // Check if children is empty
  const isEmpty = React.Children.count(children) === 0;

  return (
    <div className={`overflow-hidden rounded-xl border border-dark-700/50 ${className}`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-dark-800/80 border-b border-dark-700/50">
              {headers.map((h, idx) => (
                <th
                  key={h}
                  className={`
                    py-4 px-6 text-left text-xs font-semibold text-dark-400 uppercase tracking-wider
                    ${idx === 0 ? "rounded-tl-xl" : ""}
                    ${idx === headers.length - 1 ? "rounded-tr-xl" : ""}
                  `}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700/30 bg-dark-800/30">
            {loading ? (
              // Loading skeleton rows
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={idx}>
                  {headers.map((h, cellIdx) => (
                    <td key={`${h}-${cellIdx}`} className="py-4 px-6">
                      <div className="h-4 bg-dark-700/50 rounded animate-pulse w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : isEmpty ? (
              // Empty state
              <tr>
                <td colSpan={headers.length} className="py-16 text-center">
                  <div className="flex flex-col items-center gap-3 text-dark-400">
                    {emptyIcon || (
                      <svg
                        className="w-12 h-12 opacity-50"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                        />
                      </svg>
                    )}
                    <p className="text-sm">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            ) : (
              children
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Table Row component with hover state
export const TableRow = ({
  children,
  onClick,
  className = "",
  highlight = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  highlight?: boolean;
}) => (
  <tr
    onClick={onClick}
    className={`
      transition-colors duration-150
      ${onClick ? "cursor-pointer hover:bg-dark-700/30" : ""}
      ${highlight ? "bg-primary-500/5" : ""}
      ${className}
    `}
  >
    {children}
  </tr>
);

// Table Cell component
export const TableCell = ({
  children,
  className = "",
  align = "left",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
}) => {
  const alignStyles = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <td className={`py-4 px-6 text-sm text-dark-200 ${alignStyles[align]} ${className}`}>
      {children}
    </td>
  );
};

// Status Badge for tables
export const TableStatusBadge = ({
  status,
  variant = "default",
}: {
  status: string;
  variant?: "success" | "warning" | "danger" | "info" | "default";
}) => {
  const variantStyles = {
    success: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    warning: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    danger: "bg-red-500/20 text-red-400 border-red-500/30",
    info: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    default: "bg-dark-600/50 text-dark-300 border-dark-500/30",
  };

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-1 rounded-full
        text-xs font-medium border
        ${variantStyles[variant]}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
        variant === "success" ? "bg-emerald-400" :
        variant === "warning" ? "bg-amber-400" :
        variant === "danger" ? "bg-red-400" :
        variant === "info" ? "bg-cyan-400" :
        "bg-dark-400"
      }`} />
      {status}
    </span>
  );
};

export default Table;
