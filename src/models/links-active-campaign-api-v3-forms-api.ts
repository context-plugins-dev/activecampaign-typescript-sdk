import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3FormsApi = {
  address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3FormsApiSchema: Schema<LinksActiveCampaignApiV3FormsApi> =
  s.object<LinksActiveCampaignApiV3FormsApi>(
    {
      address: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
