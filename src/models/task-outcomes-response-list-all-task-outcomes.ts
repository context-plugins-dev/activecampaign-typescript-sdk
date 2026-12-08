import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";
import {
  taskOutcomeTaskOutcomesResponseSchema,
  type TaskOutcomeTaskOutcomesResponse,
} from "./task-outcome-task-outcomes-response.js";

export type TaskOutcomesResponseListAllTaskOutcomes = {
  taskOutcomes?: TaskOutcomeTaskOutcomesResponse[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutcomesResponseListAllTaskOutcomesSchema: Schema<TaskOutcomesResponseListAllTaskOutcomes> =
  s.object<TaskOutcomesResponseListAllTaskOutcomes>(
    {
      taskOutcomes: s.optional(s.array(s.lazy(() => taskOutcomeTaskOutcomesResponseSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
