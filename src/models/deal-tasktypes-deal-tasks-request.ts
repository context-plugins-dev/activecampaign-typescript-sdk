import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealTaskDealTasktypesDealTasksRequestSchema,
  type DealTaskDealTasktypesDealTasksRequest,
} from "./deal-task-deal-tasktypes-deal-tasks-request.js";

export type DealTasktypesDealTasksRequest = {
  dealTask?: DealTaskDealTasktypesDealTasksRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypesDealTasksRequestSchema: Schema<DealTasktypesDealTasksRequest> =
  s.object<DealTasktypesDealTasksRequest>(
    {
      dealTask: s.optional(s.lazy(() => dealTaskDealTasktypesDealTasksRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
