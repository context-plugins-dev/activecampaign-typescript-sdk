import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountAccountsRequestSchema, type AccountAccountsRequest } from "./account-accounts-request.js";

export type AccountsRequestUpdateAnAccountNew = {
  account?: AccountAccountsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsRequestUpdateAnAccountNewSchema: Schema<AccountsRequestUpdateAnAccountNew> =
  s.object<AccountsRequestUpdateAnAccountNew>(
    {
      account: s.optional(s.lazy(() => accountAccountsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
