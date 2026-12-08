import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealGroupDealGroupsResponseUpdateAPipelineSchema,
  type DealGroupDealGroupsResponseUpdateAPipeline,
} from "./deal-group-deal-groups-response-update-apipeline.js";
import { dealGroupUserSchema, type DealGroupUser } from "./deal-group-user.js";

export type DealGroupsResponseUpdateAPipeline = {
  dealGroup?: DealGroupDealGroupsResponseUpdateAPipeline;
  dealGroupGroups?: unknown[];
  dealGroupUsers?: DealGroupUser[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupsResponseUpdateAPipelineSchema: Schema<DealGroupsResponseUpdateAPipeline> =
  s.object<DealGroupsResponseUpdateAPipeline>(
    {
      dealGroup: s.optional(s.lazy(() => dealGroupDealGroupsResponseUpdateAPipelineSchema)),
      dealGroupGroups: s.optional(s.array(s.unknown())),
      dealGroupUsers: s.optional(s.array(s.lazy(() => dealGroupUserSchema))),
    },
    { additionalProperties: s.json() },
  );
