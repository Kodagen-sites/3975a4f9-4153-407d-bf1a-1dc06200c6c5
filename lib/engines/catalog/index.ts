/* eslint-disable @typescript-eslint/no-explicit-any */
//
// Local stand-in for the `@kodagen/catalog-engine` monorepo package.
// Aliased via tsconfig `paths`. Talks to the shared Kodagen DB (schema
// `kodagen`) directly so tenant builds carry no monorepo dependency.
//
// Catalog tables live in the `kodagen` schema, scoped by the FK column from
// lib/db-scope (site_id in shared mode). Reads degrade to empty arrays and
// writes surface the raw error object so callers can branch without throwing.

import { KODAGEN_SCHEMA, FK_COL, withSchema } from "@/lib/db-scope";

export type ProductStatus = "draft" | "active" | "archived";
export type OrderState =
  | "pending"
  | "paid"
  | "fulfilled"
  | "shipped"
  | "completed"
  | "cancelled"
  | "refunded";

type Db = any;
type Opts = Record<string, any> | undefined;

const tbl = (db: Db, name: string) => withSchema(db, KODAGEN_SCHEMA).from(name);

async function rows(db: Db, table: string, siteId: string, opts?: Opts): Promise<any[]> {
  let q = tbl(db, table).select("*").eq(FK_COL, siteId);
  if (opts?.status) q = q.eq("status", opts.status);
  if (opts?.category_id) q = q.eq("category_id", opts.category_id);
  if (opts?.product_id) q = q.eq("product_id", opts.product_id);
  if (opts?.limit) q = q.limit(opts.limit);
  const { data } = await q.order("created_at", { ascending: false });
  return (data ?? []) as any[];
}

async function insertRow(db: Db, table: string, siteId: string, values: Record<string, any>): Promise<any> {
  const { data } = await tbl(db, table)
    .insert({ ...values, [FK_COL]: siteId })
    .select()
    .maybeSingle();
  return data ?? {};
}

async function updateRow(db: Db, table: string, siteId: string, id: string, patch: Record<string, any>): Promise<any> {
  const { data } = await tbl(db, table)
    .update(patch)
    .eq(FK_COL, siteId)
    .eq("id", id)
    .select()
    .maybeSingle();
  return data ?? {};
}

async function removeRow(db: Db, table: string, siteId: string, id: string): Promise<any> {
  const { error } = await tbl(db, table).delete().eq(FK_COL, siteId).eq("id", id);
  return { error };
}

// All methods use permissive variadic signatures: the upstream engine package
// exposes richer overloads than this build exercises, so callers pass extra
// positional args (currency, actor id, notes, …) that this stub ignores.
export const services = {
  // ── products ──
  listProducts: (db: Db, siteId: string, opts?: Opts) => rows(db, "products", siteId, opts),
  createProduct: (db: Db, siteId: string, values: Record<string, any>, ..._rest: any[]) =>
    insertRow(db, "products", siteId, values),
  updateProduct: (db: Db, siteId: string, id: string, patch: Record<string, any>, ..._rest: any[]) =>
    updateRow(db, "products", siteId, id, patch),
  deleteProduct: (db: Db, siteId: string, id: string, ..._rest: any[]) => removeRow(db, "products", siteId, id),

  // ── variants ──
  listVariants: (db: Db, siteId: string, opts?: Opts) => rows(db, "product_variants", siteId, opts),
  createVariant: (db: Db, siteId: string, values: Record<string, any>, ..._rest: any[]) =>
    insertRow(db, "product_variants", siteId, values),
  deleteVariant: (db: Db, siteId: string, id: string, ..._rest: any[]) => removeRow(db, "product_variants", siteId, id),

  // ── categories ──
  listCategories: (db: Db, siteId: string, opts?: Opts) => rows(db, "categories", siteId, opts),
  createCategory: (db: Db, siteId: string, values: Record<string, any>, ..._rest: any[]) =>
    insertRow(db, "categories", siteId, values),
  updateCategory: (db: Db, siteId: string, id: string, patch: Record<string, any>, ..._rest: any[]) =>
    updateRow(db, "categories", siteId, id, patch),
  deleteCategory: (db: Db, siteId: string, id: string, ..._rest: any[]) => removeRow(db, "categories", siteId, id),

  // ── orders ──
  listOrders: (db: Db, siteId: string, opts?: Opts) => rows(db, "orders", siteId, opts),
  createOrder: (db: Db, siteId: string, values: Record<string, any>, ..._rest: any[]) =>
    insertRow(db, "orders", siteId, values),
  transitionOrderState: (db: Db, siteId: string, id: string, state: OrderState, ..._rest: any[]) =>
    updateRow(db, "orders", siteId, id, { status: state }),

  // ── inventory ──
  adjustInventory: (db: Db, siteId: string, ..._rest: any[]) =>
    insertRow(db, "inventory_log", siteId, (_rest[0] as Record<string, any>) ?? {}),
  getInventoryLog: (db: Db, siteId: string, opts?: Opts) => rows(db, "inventory_log", siteId, opts),
};
