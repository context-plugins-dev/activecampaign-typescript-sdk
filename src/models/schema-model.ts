import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldActiveCampaignApiV3CustomObjectsApiSchema,
  type FieldActiveCampaignApiV3CustomObjectsApi,
} from "./field-active-campaign-api-v3-custom-objects-api.js";
import { iconsSchema, type Icons } from "./icons.js";
import { labelsSchema, type Labels } from "./labels.js";
import { relationshipSchema, type Relationship } from "./relationship.js";

export type SchemaModel = {
  id?: string;
  slug?: string;
  visibility?: string;
  labels?: Labels;
  description?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  fields?: FieldActiveCampaignApiV3CustomObjectsApi[];
  icons?: Icons;
  relationships?: Relationship[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaModelSchema: Schema<SchemaModel> = s.object<SchemaModel>(
  {
    id: s.optional(s.string()),
    slug: s.optional(s.string()),
    visibility: s.optional(s.string()),
    labels: s.optional(s.lazy(() => labelsSchema)),
    description: s.optional(s.string()),
    createdTimestamp: s.optional(s.string()),
    updatedTimestamp: s.optional(s.string()),
    fields: s.optional(s.array(s.lazy(() => fieldActiveCampaignApiV3CustomObjectsApiSchema))),
    icons: s.optional(s.lazy(() => iconsSchema)),
    relationships: s.optional(s.array(s.lazy(() => relationshipSchema))),
  },
  { additionalProperties: s.json() },
);
