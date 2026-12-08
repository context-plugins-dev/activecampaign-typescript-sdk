import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tasktypeOutcomeRelSchema, type TasktypeOutcomeRel } from "./tasktype-outcome-rel.js";

export type TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation = {
  tasktypeOutcomeRel?: TasktypeOutcomeRel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelationSchema: Schema<TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation> =
  s.object<TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation>(
    {
      tasktypeOutcomeRel: s.optional(s.lazy(() => tasktypeOutcomeRelSchema)),
    },
    { additionalProperties: s.json() },
  );
