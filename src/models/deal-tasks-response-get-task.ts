import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealTaskDealTasksResponseGetTaskSchema,
  type DealTaskDealTasksResponseGetTask,
} from "./deal-task-deal-tasks-response-get-task.js";

export type DealTasksResponseGetTask = {
  dealTask?: DealTaskDealTasksResponseGetTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasksResponseGetTaskSchema: Schema<DealTasksResponseGetTask> =
  s.object<DealTasksResponseGetTask>(
    {
      dealTask: s.optional(s.lazy(() => dealTaskDealTasksResponseGetTaskSchema)),
    },
    { additionalProperties: s.json() },
  );
