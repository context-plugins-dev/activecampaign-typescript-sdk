import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealTaskDealTasksRequestSchema,
  type DealTaskDealTasksRequest,
} from "./deal-task-deal-tasks-request.js";

export type DealTasksRequestUpdateTask = {
  dealTask?: DealTaskDealTasksRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasksRequestUpdateTaskSchema: Schema<DealTasksRequestUpdateTask> =
  s.object<DealTasksRequestUpdateTask>(
    {
      dealTask: s.optional(s.lazy(() => dealTaskDealTasksRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
