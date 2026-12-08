import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Address = {
  groupid?: number;
  global?: string;
  companyName: string;
  address1: string;
  address2?: string;
  city?: string;
  state?: string;
  zip?: string;
  /** (Optional for countries that use it) */
  district?: string;
  /** Accepts a (2) two character string - country code (eg 'US', 'CA', 'MX') */
  country: string;
  allgroup?: number;
  /** Indicates default address */
  isDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressSchema: Schema<Address> = s.object<Address>(
  {
    groupid: s.optional(s.int()),
    global: s.optional(s.string()),
    companyName: s.string(),
    address1: s.string(),
    address2: s.optional(s.string()),
    city: s.optional(s.string()),
    state: s.optional(s.string()),
    zip: s.optional(s.string()),
    district: s.optional(s.string()),
    country: s.string(),
    allgroup: s.optional(s.int()),
    isDefault: s.optional(s.boolean()),
    _keysMap: {
      companyName: "company_name",
      address1: "address_1",
      address2: "address_2",
      isDefault: "is_default",
    },
  },
  { additionalProperties: s.json() },
);
