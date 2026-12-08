import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksTasktypeOutcomeRelSchema, type LinksTasktypeOutcomeRel } from "./links-tasktype-outcome-rel.js";

export type TasktypeOutcomeRel = {
  tasktypeId?: string;
  outcomeId?: string;
  displayOrder?: string;
  createdBy?: string;
  createdUtcTimestamp?: string;
  updatedBy?: unknown;
  updatedUtcTimestamp?: string;
  links?: LinksTasktypeOutcomeRel;
  id?: string;
  tasktype?: string;
  outcome?: string;
  createdBy2?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRelSchema: Schema<TasktypeOutcomeRel> = s.object<TasktypeOutcomeRel>(
  {
    tasktypeId: s.optional(s.string()),
    outcomeId: s.optional(s.string()),
    displayOrder: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createdUtcTimestamp: s.optional(s.string()),
    updatedBy: s.optional(s.unknown()),
    updatedUtcTimestamp: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksTasktypeOutcomeRelSchema)),
    id: s.optional(s.string()),
    tasktype: s.optional(s.string()),
    outcome: s.optional(s.string()),
    createdBy2: s.optional(s.string()),
    _keysMap: {
      tasktypeId: "tasktype_id",
      outcomeId: "outcome_id",
      displayOrder: "display_order",
      createdBy: "created_by",
      createdUtcTimestamp: "created_utc_timestamp",
      updatedBy: "updated_by",
      updatedUtcTimestamp: "updated_utc_timestamp",
      createdBy2: "createdBy",
    },
  },
  { additionalProperties: s.json() },
);
