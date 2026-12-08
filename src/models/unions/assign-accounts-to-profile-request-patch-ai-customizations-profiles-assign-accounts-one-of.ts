import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsSchema,
  type AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccounts,
} from "../assign-accounts-to-profile-request-patch-ai-customizations-profiles-assign-accounts.js";
import {
  assignAccountsToProfileRequestInternalSchema,
  assignAccountsToProfileRequestSchema,
  type AssignAccountsToProfileRequest,
} from "../assign-accounts-to-profile-request.js";

/** You cannot provide non-empty accountIds and set assignToAllAccounts to true at the same time. */
export type AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf =
  | AssignAccountsToProfileRequest
  | AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccounts;

export const assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOfInternalSchema: Schema<AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf> =
  s.of<AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf>(
    s.union([
      s.lazy(() => assignAccountsToProfileRequestInternalSchema),
      s.lazy(() => assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsSchema),
    ]),
  );

export const assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOfSchema: Schema<AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf> =
  s.lazySchema(() =>
    s.of<AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf>(
      s.union([
        s.lazy(() => assignAccountsToProfileRequestSchema),
        s.lazy(() => assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsSchema),
      ]),
    ),
  );
