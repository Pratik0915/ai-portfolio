import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

const Button = ({
  children,
  variant = "primary",
  onClick,
}: ButtonProps) => {
  const base =
    "px-6 py-3 rounded-xl font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:scale-105",
    secondary:
      "border border-blue-500 text-white hover:bg-blue-600 hover:scale-105",
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;