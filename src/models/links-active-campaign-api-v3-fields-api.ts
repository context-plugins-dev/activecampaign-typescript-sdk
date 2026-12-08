import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3FieldsApi = {
  options?: string;
  relations?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3FieldsApiSchema: Schema<LinksActiveCampaignApiV3FieldsApi> =
  s.object<LinksActiveCampaignApiV3FieldsApi>(
    {
      options: s.optional(s.string()),
      relations: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
