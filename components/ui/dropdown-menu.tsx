/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

export function DropdownMenu({ children }: any) {
  return <div className="relative inline-block">{children}</div>;
}
export const DropdownMenuTrigger = ({ children, asChild, ...props }: any) => <div {...props}>{children}</div>;
export const DropdownMenuContent = ({ className, ...props }: any) => (
  <div className={cn("absolute right-0 z-50 mt-1 min-w-[10rem] rounded-lg border border-gray-200 bg-white p-1 shadow-lg", className)} {...props} />
);
export const DropdownMenuItem = ({ className, ...props }: any) => (
  <button type="button" className={cn("flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-gray-100", className)} {...props} />
);
export const DropdownMenuSeparator = ({ className, ...props }: any) => (
  <div className={cn("my-1 h-px bg-gray-100", className)} {...props} />
);
export const DropdownMenuLabel = ({ className, ...props }: any) => (
  <div className={cn("px-2 py-1.5 text-xs font-semibold text-gray-400", className)} {...props} />
);
export default DropdownMenu;
