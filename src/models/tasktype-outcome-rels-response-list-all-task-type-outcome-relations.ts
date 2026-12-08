import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";
import { tasktypeOutcomeRelSchema, type TasktypeOutcomeRel } from "./tasktype-outcome-rel.js";

export type TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations = {
  tasktypeOutcomeRels?: TasktypeOutcomeRel[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelationsSchema: Schema<TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations> =
  s.object<TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations>(
    {
      tasktypeOutcomeRels: s.optional(s.array(s.lazy(() => tasktypeOutcomeRelSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
