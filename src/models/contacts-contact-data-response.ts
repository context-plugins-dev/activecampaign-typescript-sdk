import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactDatumSchema, type ContactDatum } from "./contact-datum.js";

export type ContactsContactDataResponse = {
  contactDatum?: ContactDatum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactDataResponseSchema: Schema<ContactsContactDataResponse> =
  s.object<ContactsContactDataResponse>(
    {
      contactDatum: s.optional(s.lazy(() => contactDatumSchema)),
    },
    { additionalProperties: s.json() },
  );
