import React from "react";

export const Button = ({
  children,
  className = "",
  variant,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: string }) => {
  const base =
    "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none";
  const variants: Record<string, string> = {
    outline:
      "border border-gray-500 bg-transparent text-white hover:bg-gray-700",
    default: "bg-indigo-600 text-white hover:bg-indigo-500",
  };
  return (
    <button
      className={`${base} ${variants[variant || "default"]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
