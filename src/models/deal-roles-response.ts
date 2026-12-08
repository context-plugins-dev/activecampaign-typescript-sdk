import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealRoleSchema, type DealRole } from "./deal-role.js";
import { metaWithoutCurrenciesSchema, type MetaWithoutCurrencies } from "./meta-without-currencies.js";

export type DealRolesResponse = {
  dealRoles?: DealRole[];
  meta?: MetaWithoutCurrencies;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealRolesResponseSchema: Schema<DealRolesResponse> = s.object<DealRolesResponse>(
  {
    dealRoles: s.optional(s.array(s.lazy(() => dealRoleSchema))),
    meta: s.optional(s.lazy(() => metaWithoutCurrenciesSchema)),
  },
  { additionalProperties: s.json() },
);
