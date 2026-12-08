import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAccountsResponseRetrieveAnAccountSchema,
  type AccountAccountsResponseRetrieveAnAccount,
} from "./account-accounts-response-retrieve-an-account.js";

export type AccountsResponseRetrieveAnAccount = {
  account?: AccountAccountsResponseRetrieveAnAccount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsResponseRetrieveAnAccountSchema: Schema<AccountsResponseRetrieveAnAccount> =
  s.object<AccountsResponseRetrieveAnAccount>(
    {
      account: s.optional(s.lazy(() => accountAccountsResponseRetrieveAnAccountSchema)),
    },
    { additionalProperties: s.json() },
  );
