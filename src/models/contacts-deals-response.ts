import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealContactsDealsResponseSchema,
  type DealContactsDealsResponse,
} from "./deal-contacts-deals-response.js";

export type ContactsDealsResponse = {
  deals?: DealContactsDealsResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsDealsResponseSchema: Schema<ContactsDealsResponse> = s.object<ContactsDealsResponse>(
  {
    deals: s.optional(s.array(s.lazy(() => dealContactsDealsResponseSchema))),
  },
  { additionalProperties: s.json() },
);
