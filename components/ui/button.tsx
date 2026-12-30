"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-light active:bg-accent-dark shadow-lg shadow-accent/20",
  secondary:
    "layer-glass hover:bg-glass-hover text-fg border border-glass-border",
  ghost: "hover:bg-glass-hover text-fg-secondary hover:text-fg",
  danger: "bg-danger text-white hover:opacity-90",
} as const;

const sizes = {
  sm: "h-9 px-3 text-sm rounded-[var(--radius-md)]",
  md: "h-11 px-5 text-sm rounded-[var(--radius-lg)]",
  lg: "h-13 px-7 text-base rounded-[var(--radius-lg)]",
  icon: "h-11 w-11 rounded-[var(--radius-lg)]",
} as const;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200",
          "disabled:opacity-50 disabled:pointer-events-none",
          "cursor-pointer select-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, type ButtonProps };
