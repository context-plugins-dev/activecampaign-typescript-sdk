import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorActiveCampaignApiV3CustomObjectsApiSchema,
  type ErrorActiveCampaignApiV3CustomObjectsApi,
} from "./error-active-campaign-api-v3-custom-objects-api.js";

export type CustomObjectsSchemas422Error = {
  errors?: ErrorActiveCampaignApiV3CustomObjectsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemas422ErrorSchema: Schema<CustomObjectsSchemas422Error> =
  s.object<CustomObjectsSchemas422Error>(
    {
      errors: s.optional(s.array(s.lazy(() => errorActiveCampaignApiV3CustomObjectsApiSchema))),
    },
    { additionalProperties: s.json() },
  );
