import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountAccountsNotesResponse = {
  name?: string;
  accountUrl?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAccountsNotesResponseSchema: Schema<AccountAccountsNotesResponse> =
  s.object<AccountAccountsNotesResponse>(
    {
      name: s.optional(s.string()),
      accountUrl: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
