import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsBounceLogs404ErrorRetrieveContactBounceLogs = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsBounceLogs404ErrorRetrieveContactBounceLogsSchema: Schema<ContactsBounceLogs404ErrorRetrieveContactBounceLogs> =
  s.object<ContactsBounceLogs404ErrorRetrieveContactBounceLogs>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
