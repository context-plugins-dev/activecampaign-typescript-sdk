import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressAddressesResponseSchema,
  type AddressAddressesResponse,
} from "./address-addresses-response.js";

export type AddressesResponse = {
  address?: AddressAddressesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressesResponseSchema: Schema<AddressesResponse> = s.object<AddressesResponse>(
  {
    address: s.optional(s.lazy(() => addressAddressesResponseSchema)),
  },
  { additionalProperties: s.json() },
);
