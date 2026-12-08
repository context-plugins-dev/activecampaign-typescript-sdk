import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3EcommerceApi = {
  connection?: string;
  orders?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3EcommerceApiSchema: Schema<LinksActiveCampaignApiV3EcommerceApi> =
  s.object<LinksActiveCampaignApiV3EcommerceApi>(
    {
      connection: s.optional(s.string()),
      orders: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
