/* eslint-disable @typescript-eslint/no-explicit-any */
//
// Minimal local stand-in for the `@kodagen/booking-engine` monorepo package.
// This catalog build keeps no booking routes; the only remaining consumer is
// the shared admin dashboard, which reads bookings/resources/customers to fill
// summary widgets. A bookstore has none of these, so the reads resolve to
// empty arrays — the dashboard renders its zero-state without a monorepo dep.

export type BookingState = "pending" | "confirmed" | "active" | "completed" | "cancelled" | "no_show";

export const services = {
  listBookings: async (_db: any, _siteId: string, _opts?: any): Promise<any[]> => [],
  listResources: async (_db: any, _siteId: string, _opts?: any): Promise<any[]> => [],
  listCustomers: async (_db: any, _siteId: string, _opts?: any): Promise<any[]> => [],
};
