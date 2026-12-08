import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactLogs404ErrorRetrieveContactLogs = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactLogs404ErrorRetrieveContactLogsSchema: Schema<ContactsContactLogs404ErrorRetrieveContactLogs> =
  s.object<ContactsContactLogs404ErrorRetrieveContactLogs>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
