import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactDeals404ErrorRetrieveContactDealsList = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactDeals404ErrorRetrieveContactDealsListSchema: Schema<ContactsContactDeals404ErrorRetrieveContactDealsList> =
  s.object<ContactsContactDeals404ErrorRetrieveContactDealsList>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
