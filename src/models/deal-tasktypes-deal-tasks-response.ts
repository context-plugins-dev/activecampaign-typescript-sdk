import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealDealTasktypesDealTasksResponseSchema,
  type DealDealTasktypesDealTasksResponse,
} from "./deal-deal-tasktypes-deal-tasks-response.js";
import {
  dealTaskDealTasktypesDealTasksResponseSchema,
  type DealTaskDealTasktypesDealTasksResponse,
} from "./deal-task-deal-tasktypes-deal-tasks-response.js";

export type DealTasktypesDealTasksResponse = {
  dealTasks?: DealTaskDealTasktypesDealTasksResponse[];
  deals?: DealDealTasktypesDealTasksResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypesDealTasksResponseSchema: Schema<DealTasktypesDealTasksResponse> =
  s.object<DealTasktypesDealTasksResponse>(
    {
      dealTasks: s.optional(s.array(s.lazy(() => dealTaskDealTasktypesDealTasksResponseSchema))),
      deals: s.optional(s.array(s.lazy(() => dealDealTasktypesDealTasksResponseSchema))),
    },
    { additionalProperties: s.json() },
  );
