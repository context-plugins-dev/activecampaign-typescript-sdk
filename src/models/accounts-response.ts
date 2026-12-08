import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountAccountsResponseSchema, type AccountAccountsResponse } from "./account-accounts-response.js";

export type AccountsResponse = {
  account?: AccountAccountsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsResponseSchema: Schema<AccountsResponse> = s.object<AccountsResponse>(
  {
    account: s.optional(s.lazy(() => accountAccountsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
