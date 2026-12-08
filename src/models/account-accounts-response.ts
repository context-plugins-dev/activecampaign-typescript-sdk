import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldAccountSchema, type FieldAccount } from "./field-account.js";

export type AccountAccountsResponse = {
  name?: string;
  accountUrl?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  links?: unknown[];
  fields?: FieldAccount[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAccountsResponseSchema: Schema<AccountAccountsResponse> =
  s.object<AccountAccountsResponse>(
    {
      name: s.optional(s.string()),
      accountUrl: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      links: s.optional(s.array(s.unknown())),
      fields: s.optional(s.array(s.lazy(() => fieldAccountSchema))),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
