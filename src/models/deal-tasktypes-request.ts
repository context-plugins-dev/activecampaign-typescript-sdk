import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealTasktypeSchema, type DealTasktype } from "./deal-tasktype.js";

export type DealTasktypesRequest = {
  dealTasktype?: DealTasktype;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypesRequestSchema: Schema<DealTasktypesRequest> = s.object<DealTasktypesRequest>(
  {
    dealTasktype: s.optional(s.lazy(() => dealTasktypeSchema)),
  },
  { additionalProperties: s.json() },
);
