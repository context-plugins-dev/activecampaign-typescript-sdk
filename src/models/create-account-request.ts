import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { childAccountsProductSchema, type ChildAccountsProduct } from "./child-accounts-product.js";

export type CreateAccountRequest = {
  /** Display name for the account */
  accountName: string;
  /** Custom domain (CNAME) for the account */
  cname?: string | null;
  /** Contact or account owner name */
  name: string;
  /** Primary account email */
  email: string;
  /** Notification email address for account-related alerts */
  notification: string;
  /** Account language name (e.g. polish, dutch, english) */
  language?: string | null;
  /** IANA timezone identifier (e.g. Europe/Amsterdam, America/New_York) */
  timezone?: string | null;
  /** Deprecated. Use snapshot_id instead. */
  snapshot?: string | null;
  /** Currency code (e.g. USD, PLN, EUR) */
  currency?: string | null;
  /** Billing interval in months */
  billingInterval: number;
  /** Product configuration. Array must be non-empty. */
  products: ChildAccountsProduct[];
  /**
   * Billing profile identifier. Go to update card/billing settings, copy the string_id from the
   * URL.
   */
  profile?: string | null;
  /** ISO country code (e.g. US, PL, GB) @default "US" */
  country?: string;
  /**
   * ID of the snapshot to clone from. Obtain from GET /api/child-account-snapshots/v1/ endpoint.
   */
  snapshotId?: number | null;
};

const createAccountRequestProperties: s.Shape<CreateAccountRequest> = {
  accountName: s.string(),
  cname: s.optionalNullable(s.string()),
  name: s.string(),
  email: s.string(),
  notification: s.string(),
  language: s.optionalNullable(s.string()),
  timezone: s.optionalNullable(s.string()),
  snapshot: s.optionalNullable(s.string()),
  currency: s.optionalNullable(s.string()),
  billingInterval: s.int(),
  products: s.array(s.lazy(() => childAccountsProductSchema)),
  profile: s.optionalNullable(s.string()),
  country: s.defaulted(s.string(), "US"),
  snapshotId: s.optionalNullable(s.int()),
  _keysMap: {
    accountName: "account_name",
    billingInterval: "billing_interval",
    snapshotId: "snapshot_id",
  },
};

export const createAccountRequestInternalSchema: Schema<CreateAccountRequest> =
  s.object<CreateAccountRequest>(createAccountRequestProperties);

export const createAccountRequestSchema: Schema<CreateAccountRequest> = s.lazySchema(() =>
  s.object<CreateAccountRequest>({
    ...createAccountRequestProperties,
    email: s.string().check(s.email()),
    products: s.array(s.lazy(() => childAccountsProductSchema)).check(s.minLength(1)),
  }),
);
