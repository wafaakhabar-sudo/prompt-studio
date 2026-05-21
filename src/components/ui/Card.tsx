import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-zinc-900 border border-zinc-800 p-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
