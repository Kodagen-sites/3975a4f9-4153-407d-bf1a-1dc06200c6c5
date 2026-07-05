/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
import { cn } from "@/lib/cn";

export function Badge({ className, variant, ...props }: any) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "outline" ? "border border-gray-300 text-gray-700" : "bg-gray-100 text-gray-800",
        className,
      )}
      {...props}
    />
  );
}
export default Badge;
