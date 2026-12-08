import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3MessagesApi = {
  user?: string;
  hyperlinks?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3MessagesApiSchema: Schema<LinksActiveCampaignApiV3MessagesApi> =
  s.object<LinksActiveCampaignApiV3MessagesApi>(
    {
      user: s.optional(s.string()),
      hyperlinks: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
