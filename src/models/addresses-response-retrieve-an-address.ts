import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressWithCompanyNameSchema, type AddressWithCompanyName } from "./address-with-company-name.js";

export type AddressesResponseRetrieveAnAddress = {
  address?: AddressWithCompanyName;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressesResponseRetrieveAnAddressSchema: Schema<AddressesResponseRetrieveAnAddress> =
  s.object<AddressesResponseRetrieveAnAddress>(
    {
      address: s.optional(s.lazy(() => addressWithCompanyNameSchema)),
    },
    { additionalProperties: s.json() },
  );
