import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[12px] bg-white border border-[#e5e3df] p-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
