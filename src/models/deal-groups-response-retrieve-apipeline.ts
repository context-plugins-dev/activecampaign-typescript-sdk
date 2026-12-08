import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealGroupWithCdateSchema, type DealGroupWithCdate } from "./deal-group-with-cdate.js";
import { dealStageSchema, type DealStage } from "./deal-stage.js";

export type DealGroupsResponseRetrieveAPipeline = {
  dealGroup?: DealGroupWithCdate;
  dealStages?: DealStage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupsResponseRetrieveAPipelineSchema: Schema<DealGroupsResponseRetrieveAPipeline> =
  s.object<DealGroupsResponseRetrieveAPipeline>(
    {
      dealGroup: s.optional(s.lazy(() => dealGroupWithCdateSchema)),
      dealStages: s.optional(s.array(s.lazy(() => dealStageSchema))),
    },
    { additionalProperties: s.json() },
  );
