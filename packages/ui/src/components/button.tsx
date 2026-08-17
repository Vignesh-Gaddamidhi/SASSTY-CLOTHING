import React from "react";
import { cn } from "../utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-mono font-bold uppercase tracking-wider rounded-2xl transition-all disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary: "bg-black text-[#D4AF37] hover:bg-neutral-800 border border-black shadow-md",
      secondary: "bg-[#1e293b] text-white hover:bg-slate-700 border border-slate-700",
      outline: "border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10",
      ghost: "text-slate-300 hover:bg-slate-800/50"
    };

    const sizes = {
      sm: "px-3 py-1.5 text-[10px]",
      md: "px-5 py-2.5 text-xs",
      lg: "px-7 py-3.5 text-sm"
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";