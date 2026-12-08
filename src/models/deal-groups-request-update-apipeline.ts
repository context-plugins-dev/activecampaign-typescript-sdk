import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealGroupDealGroupsRequestSchema,
  type DealGroupDealGroupsRequest,
} from "./deal-group-deal-groups-request.js";

export type DealGroupsRequestUpdateAPipeline = {
  dealGroup?: DealGroupDealGroupsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupsRequestUpdateAPipelineSchema: Schema<DealGroupsRequestUpdateAPipeline> =
  s.object<DealGroupsRequestUpdateAPipeline>(
    {
      dealGroup: s.optional(s.lazy(() => dealGroupDealGroupsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
