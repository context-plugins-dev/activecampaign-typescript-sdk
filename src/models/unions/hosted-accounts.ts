import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { childAccountResponseSchema, type ChildAccountResponse } from "../child-account-response.js";

export type HostedAccounts = ChildAccountResponse[] | Record<string, ChildAccountResponse>;

export const hostedAccountsSchema: Schema<HostedAccounts> = s.of<HostedAccounts>(
  s.union([
    s.array(s.lazy(() => childAccountResponseSchema)),
    s.record(
      s.string(),
      s.lazy(() => childAccountResponseSchema),
    ),
  ]),
);
