import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSchema, type Account } from "./account.js";

export type AccountsRequest = {
  account?: Account;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsRequestSchema: Schema<AccountsRequest> = s.object<AccountsRequest>(
  {
    account: s.optional(s.lazy(() => accountSchema)),
  },
  { additionalProperties: s.json() },
);
