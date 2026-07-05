/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
import { cn } from "@/lib/cn";

export const Avatar = ({ className, ...props }: any) => (
  <span className={cn("inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gray-200", className)} {...props} />
);
export const AvatarImage = ({ className, ...props }: any) => (
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  <img className={cn("h-full w-full object-cover", className)} {...props} />
);
export const AvatarFallback = ({ className, ...props }: any) => (
  <span className={cn("text-xs font-medium text-gray-600", className)} {...props} />
);
export default Avatar;
