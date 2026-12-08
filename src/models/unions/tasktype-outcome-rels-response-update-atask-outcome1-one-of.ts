import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  tasktypeOutcomeRelsResponseUpdateATaskOutcome1WithErrorsSchema,
  type TasktypeOutcomeRelsResponseUpdateATaskOutcome1WithErrors,
} from "../tasktype-outcome-rels-response-update-atask-outcome1-with-errors.js";

export type TasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf =
  TasktypeOutcomeRelsResponseUpdateATaskOutcome1WithErrors;

export const tasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOfSchema: Schema<TasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf> =
  s.of<TasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf>(
    s.union([s.lazy(() => tasktypeOutcomeRelsResponseUpdateATaskOutcome1WithErrorsSchema)]),
  );
