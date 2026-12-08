import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AssignAccountsToProfileRequest = {
  accountIds: number[];
  reassign?: boolean;
};

const assignAccountsToProfileRequestProperties: s.Shape<AssignAccountsToProfileRequest> = {
  accountIds: s.array(s.int()),
  reassign: s.optional(s.boolean()),
  _keysMap: {
    accountIds: "account_ids",
  },
};

export const assignAccountsToProfileRequestInternalSchema: Schema<AssignAccountsToProfileRequest> =
  s.object<AssignAccountsToProfileRequest>(assignAccountsToProfileRequestProperties);

export const assignAccountsToProfileRequestSchema: Schema<AssignAccountsToProfileRequest> = s.lazySchema(() =>
  s.object<AssignAccountsToProfileRequest>({
    ...assignAccountsToProfileRequestProperties,
    accountIds: s.array(s.int().check(s.gte(1))).check(s.minLength(1)),
  }),
);
