import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealTaskSchema, type DealTask } from "./deal-task.js";

export type DealTasksRequest = {
  dealTask?: DealTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasksRequestSchema: Schema<DealTasksRequest> = s.object<DealTasksRequest>(
  {
    dealTask: s.optional(s.lazy(() => dealTaskSchema)),
  },
  { additionalProperties: s.json() },
);
