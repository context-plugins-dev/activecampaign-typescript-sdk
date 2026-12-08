import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountAccountsResponseRetrieveAnAccount = {
  name?: string;
  accountUrl?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAccountsResponseRetrieveAnAccountSchema: Schema<AccountAccountsResponseRetrieveAnAccount> =
  s.object<AccountAccountsResponseRetrieveAnAccount>(
    {
      name: s.optional(s.string()),
      accountUrl: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      links: s.optional(s.array(s.unknown())),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
