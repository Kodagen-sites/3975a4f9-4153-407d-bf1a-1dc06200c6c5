/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
import { cn } from "@/lib/cn";

export const Card = React.forwardRef<HTMLDivElement, any>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-xl border border-gray-200 bg-white shadow-sm", className)} {...props} />
));
Card.displayName = "Card";

export const CardHeader = ({ className, ...props }: any) => (
  <div className={cn("p-4 border-b border-gray-100", className)} {...props} />
);
export const CardTitle = ({ className, ...props }: any) => (
  <h3 className={cn("font-semibold text-gray-900", className)} {...props} />
);
export const CardContent = ({ className, ...props }: any) => (
  <div className={cn("p-4", className)} {...props} />
);
export const CardFooter = ({ className, ...props }: any) => (
  <div className={cn("p-4 border-t border-gray-100", className)} {...props} />
);
export default Card;
