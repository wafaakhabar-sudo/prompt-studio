import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium rounded-[8px] transition-colors duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5645d4] focus-visible:ring-offset-2",
          "disabled:opacity-40 disabled:pointer-events-none",
          variant === "primary" &&
            "bg-[#5645d4] text-white hover:bg-[#4534b3]",
          variant === "secondary" &&
            "border border-[#c8c4be] dark:border-[#3a3835] text-[#1a1a1a] dark:text-[#f0eeec] bg-transparent hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a]",
          variant === "ghost" &&
            "text-[#1a1a1a] dark:text-[#f0eeec] bg-transparent hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] rounded-[6px]",
          variant === "danger" &&
            "bg-[#e03131] text-white hover:bg-red-700",
          size === "sm" && "h-8 px-3 text-xs gap-1.5",
          size === "md" && "h-[44px] px-[18px] text-sm gap-2",
          size === "lg" && "h-12 px-6 text-[15px] gap-2",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
