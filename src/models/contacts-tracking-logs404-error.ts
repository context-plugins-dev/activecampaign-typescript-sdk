import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsTrackingLogs404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsTrackingLogs404ErrorSchema: Schema<ContactsTrackingLogs404Error> =
  s.object<ContactsTrackingLogs404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
