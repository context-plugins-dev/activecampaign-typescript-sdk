import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsTrackingLogsResponse = {
  trackingLogs?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsTrackingLogsResponseSchema: Schema<ContactsTrackingLogsResponse> =
  s.object<ContactsTrackingLogsResponse>(
    {
      trackingLogs: s.optional(s.array(s.unknown())),
    },
    { additionalProperties: s.json() },
  );
