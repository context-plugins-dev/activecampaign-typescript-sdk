import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactContactSyncRequestSchema,
  type ContactContactSyncRequest,
} from "./contact-contact-sync-request.js";

export type ContactSyncRequest = {
  contact?: ContactContactSyncRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSyncRequestSchema: Schema<ContactSyncRequest> = s.object<ContactSyncRequest>(
  {
    contact: s.optional(s.lazy(() => contactContactSyncRequestSchema)),
  },
  { additionalProperties: s.json() },
);
