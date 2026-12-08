import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccounts = {
  reassign?: boolean;
  assignToAllAccounts: boolean;
};

export const assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsSchema: Schema<AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccounts> =
  s.object<AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccounts>({
    reassign: s.optional(s.boolean()),
    assignToAllAccounts: s.boolean(),
    _keysMap: {
      assignToAllAccounts: "assign_to_all_accounts",
    },
  });
