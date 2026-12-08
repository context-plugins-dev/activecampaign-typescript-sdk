import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactContactSyncResponseSchema,
  type ContactContactSyncResponse,
} from "./contact-contact-sync-response.js";
import {
  fieldValueContactSyncResponseSchema,
  type FieldValueContactSyncResponse,
} from "./field-value-contact-sync-response.js";

export type ContactSyncResponse = {
  fieldValues?: FieldValueContactSyncResponse[];
  contact?: ContactContactSyncResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSyncResponseSchema: Schema<ContactSyncResponse> = s.object<ContactSyncResponse>(
  {
    fieldValues: s.optional(s.array(s.lazy(() => fieldValueContactSyncResponseSchema))),
    contact: s.optional(s.lazy(() => contactContactSyncResponseSchema)),
  },
  { additionalProperties: s.json() },
);
