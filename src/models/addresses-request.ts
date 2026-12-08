import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";

export type AddressesRequest = {
  address?: Address;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressesRequestSchema: Schema<AddressesRequest> = s.object<AddressesRequest>(
  {
    address: s.optional(s.lazy(() => addressSchema)),
  },
  { additionalProperties: s.json() },
);
