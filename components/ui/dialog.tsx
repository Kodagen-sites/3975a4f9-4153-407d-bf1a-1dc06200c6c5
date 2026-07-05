/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

export function Dialog({ open, children }: any) {
  if (open === false) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">{children}</div>;
}
export const DialogTrigger = ({ children, ...props }: any) => <div {...props}>{children}</div>;
export const DialogContent = ({ className, ...props }: any) => (
  <div className={cn("w-full max-w-lg rounded-xl bg-white p-6 shadow-xl", className)} {...props} />
);
export const DialogHeader = ({ className, ...props }: any) => (
  <div className={cn("mb-4 space-y-1", className)} {...props} />
);
export const DialogTitle = ({ className, ...props }: any) => (
  <h2 className={cn("text-lg font-semibold text-gray-900", className)} {...props} />
);
export const DialogDescription = ({ className, ...props }: any) => (
  <p className={cn("text-sm text-gray-500", className)} {...props} />
);
export const DialogFooter = ({ className, ...props }: any) => (
  <div className={cn("mt-6 flex justify-end gap-2", className)} {...props} />
);
export default Dialog;
