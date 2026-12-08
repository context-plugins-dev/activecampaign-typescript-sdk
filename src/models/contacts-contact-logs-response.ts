import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactLogsResponse = {
  contactLogs?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactLogsResponseSchema: Schema<ContactsContactLogsResponse> =
  s.object<ContactsContactLogsResponse>(
    {
      contactLogs: s.optional(s.array(s.unknown())),
    },
    { additionalProperties: s.json() },
  );
