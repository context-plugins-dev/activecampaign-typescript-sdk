import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealGroupDealGroupsResponseSchema,
  type DealGroupDealGroupsResponse,
} from "./deal-group-deal-groups-response.js";
import { dealGroupUserSchema, type DealGroupUser } from "./deal-group-user.js";
import { dealStageSchema, type DealStage } from "./deal-stage.js";

export type DealGroupsResponse = {
  dealGroup?: DealGroupDealGroupsResponse;
  dealGroupGroups?: unknown[];
  dealGroupUsers?: DealGroupUser[];
  dealStages?: DealStage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupsResponseSchema: Schema<DealGroupsResponse> = s.object<DealGroupsResponse>(
  {
    dealGroup: s.optional(s.lazy(() => dealGroupDealGroupsResponseSchema)),
    dealGroupGroups: s.optional(s.array(s.unknown())),
    dealGroupUsers: s.optional(s.array(s.lazy(() => dealGroupUserSchema))),
    dealStages: s.optional(s.array(s.lazy(() => dealStageSchema))),
  },
  { additionalProperties: s.json() },
);
