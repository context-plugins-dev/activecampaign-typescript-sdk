import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { childAccountDataSchema, type ChildAccountData } from "../child-account-data.js";

export type AssignedAccounts = ChildAccountData[] | Record<string, ChildAccountData> | null;

export const assignedAccountsSchema: Schema<AssignedAccounts> = s.of<AssignedAccounts>(
  s.nullable(
    s.union([
      s.array(s.lazy(() => childAccountDataSchema)),
      s.record(
        s.string(),
        s.lazy(() => childAccountDataSchema),
      ),
    ]),
  ),
);
