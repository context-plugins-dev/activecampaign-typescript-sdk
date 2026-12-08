import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsTrackingLogs404ErrorRetrieveContactTrackingLogs = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsTrackingLogs404ErrorRetrieveContactTrackingLogsSchema: Schema<ContactsTrackingLogs404ErrorRetrieveContactTrackingLogs> =
  s.object<ContactsTrackingLogs404ErrorRetrieveContactTrackingLogs>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
