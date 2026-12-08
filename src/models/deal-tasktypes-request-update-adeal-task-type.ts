import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealTasktypeDealTasktypesRequestSchema,
  type DealTasktypeDealTasktypesRequest,
} from "./deal-tasktype-deal-tasktypes-request.js";

export type DealTasktypesRequestUpdateADealTaskType = {
  dealTasktype?: DealTasktypeDealTasktypesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypesRequestUpdateADealTaskTypeSchema: Schema<DealTasktypesRequestUpdateADealTaskType> =
  s.object<DealTasktypesRequestUpdateADealTaskType>(
    {
      dealTasktype: s.optional(s.lazy(() => dealTasktypeDealTasktypesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
