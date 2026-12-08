import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealRoleSchema, type DealRole } from "./deal-role.js";

export type DealRolesResponseCreateADealRole = {
  dealRole?: DealRole;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealRolesResponseCreateADealRoleSchema: Schema<DealRolesResponseCreateADealRole> =
  s.object<DealRolesResponseCreateADealRole>(
    {
      dealRole: s.optional(s.lazy(() => dealRoleSchema)),
    },
    { additionalProperties: s.json() },
  );
