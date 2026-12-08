import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { assignedAccountsSchema, type AssignedAccounts } from "./unions/assigned-accounts.js";

export type ProfileResponse = {
  id: number;
  resellerId: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  assignedAccountsCount: number;
  assignedAccounts?: AssignedAccounts;
};

export const profileResponseSchema: Schema<ProfileResponse> = s.object<ProfileResponse>({
  id: s.int(),
  resellerId: s.int(),
  name: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  assignedAccountsCount: s.int(),
  assignedAccounts: s.optional(s.lazy(() => assignedAccountsSchema)),
  _keysMap: {
    resellerId: "reseller_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
    assignedAccountsCount: "assigned_accounts_count",
    assignedAccounts: "assigned_accounts",
  },
});
