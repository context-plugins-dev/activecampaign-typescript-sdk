import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealTasktypeDealTasktypesResponseSchema,
  type DealTasktypeDealTasktypesResponse,
} from "./deal-tasktype-deal-tasktypes-response.js";

export type DealTasktypesResponse = {
  dealTasktype?: DealTasktypeDealTasktypesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypesResponseSchema: Schema<DealTasktypesResponse> = s.object<DealTasktypesResponse>(
  {
    dealTasktype: s.optional(s.lazy(() => dealTasktypeDealTasktypesResponseSchema)),
  },
  { additionalProperties: s.json() },
);
