import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressWithCompanyNameSchema, type AddressWithCompanyName } from "./address-with-company-name.js";

export type AddressesResponseUpdateAnAddress = {
  address?: AddressWithCompanyName;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressesResponseUpdateAnAddressSchema: Schema<AddressesResponseUpdateAnAddress> =
  s.object<AddressesResponseUpdateAnAddress>(
    {
      address: s.optional(s.lazy(() => addressWithCompanyNameSchema)),
    },
    { additionalProperties: s.json() },
  );
