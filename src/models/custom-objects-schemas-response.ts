import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignApiV3CustomObjectsApiSchema,
  type MetaActiveCampaignApiV3CustomObjectsApi,
} from "./meta-active-campaign-api-v3-custom-objects-api.js";
import { schemaModelSchema, type SchemaModel } from "./schema-model.js";

export type CustomObjectsSchemasResponse = {
  schemas?: SchemaModel[];
  meta?: MetaActiveCampaignApiV3CustomObjectsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasResponseSchema: Schema<CustomObjectsSchemasResponse> =
  s.object<CustomObjectsSchemasResponse>(
    {
      schemas: s.optional(s.array(s.lazy(() => schemaModelSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3CustomObjectsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
