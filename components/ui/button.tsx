/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

export const Button = React.forwardRef<HTMLButtonElement, any>(
  ({ className, variant, size, asChild, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-50",
        variant === "outline" && "border border-gray-300 bg-transparent",
        variant === "ghost" && "bg-transparent hover:bg-gray-100",
        variant === "destructive" && "bg-red-600 text-white",
        (!variant || variant === "default") && "bg-gray-900 text-white hover:bg-gray-800",
        size === "sm" && "px-3 py-1.5 text-xs",
        size === "icon" && "h-9 w-9 p-0",
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";
export default Button;
