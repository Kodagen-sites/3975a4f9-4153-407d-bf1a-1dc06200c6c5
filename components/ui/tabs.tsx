/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

const TabsCtx = React.createContext<{ value: string; setValue: (v: string) => void }>({
  value: "",
  setValue: () => {},
});

export function Tabs({ value, defaultValue, onValueChange, className, children }: any) {
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const current = value ?? internal;
  const setValue = (v: string) => {
    setInternal(v);
    onValueChange?.(v);
  };
  return (
    <TabsCtx.Provider value={{ value: current, setValue }}>
      <div className={className}>{children}</div>
    </TabsCtx.Provider>
  );
}
export const TabsList = ({ className, ...props }: any) => (
  <div className={cn("inline-flex gap-1 rounded-lg bg-gray-100 p-1", className)} {...props} />
);
export function TabsTrigger({ value, className, ...props }: any) {
  const ctx = React.useContext(TabsCtx);
  const active = ctx.value === value;
  return (
    <button
      type="button"
      onClick={() => ctx.setValue(value)}
      className={cn("rounded-md px-3 py-1.5 text-sm font-medium", active ? "bg-white shadow-sm" : "text-gray-500", className)}
      {...props}
    />
  );
}
export function TabsContent({ value, className, ...props }: any) {
  const ctx = React.useContext(TabsCtx);
  if (ctx.value !== value) return null;
  return <div className={className} {...props} />;
}
export default Tabs;
