import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealTaskDealTasksResponseSchema,
  type DealTaskDealTasksResponse,
} from "./deal-task-deal-tasks-response.js";
import { metaWithoutCurrenciesSchema, type MetaWithoutCurrencies } from "./meta-without-currencies.js";

export type DealTasksResponse = {
  dealTasks?: DealTaskDealTasksResponse[];
  meta?: MetaWithoutCurrencies;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasksResponseSchema: Schema<DealTasksResponse> = s.object<DealTasksResponse>(
  {
    dealTasks: s.optional(s.array(s.lazy(() => dealTaskDealTasksResponseSchema))),
    meta: s.optional(s.lazy(() => metaWithoutCurrenciesSchema)),
  },
  { additionalProperties: s.json() },
);
