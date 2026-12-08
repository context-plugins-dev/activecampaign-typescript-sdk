import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcomCustomer = {
  /** The id of the connection object for the service where the customer originates. */
  connectionid: string;
  /** The id of the customer in the external service. */
  externalid: string;
  /** The email address of the customer. */
  email: string;
  /**
   * Indication of whether customer has opt-ed in to marketing communications. 0 = not opted-in, 1 =
   * opted-in. A value of 0 means the contact will match the "Has not opted in to marketing" segment
   * condition and a value of 1 means the contact will match the "Has opted in to marketing" segment
   * condition.
   */
  acceptsMarketing?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomCustomerSchema: Schema<EcomCustomer> = s.object<EcomCustomer>(
  {
    connectionid: s.string(),
    externalid: s.string(),
    email: s.string(),
    acceptsMarketing: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
