import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealTaskDealTasktypesDealTasksRequest = {
  /** Deal task type's id to move deal tasks to */
  dealTasktype?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTaskDealTasktypesDealTasksRequestSchema: Schema<DealTaskDealTasktypesDealTasksRequest> =
  s.object<DealTaskDealTasktypesDealTasksRequest>(
    {
      dealTasktype: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
