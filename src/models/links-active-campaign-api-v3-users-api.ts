import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3UsersApi = {
  lists?: string;
  userGroup?: string;
  dealGroupTotals?: string;
  dealGroupUsers?: string;
  configs?: string;
  dealConnection?: string;
  userConversationsPermission?: string;
  seatUser?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3UsersApiSchema: Schema<LinksActiveCampaignApiV3UsersApi> =
  s.object<LinksActiveCampaignApiV3UsersApi>(
    {
      lists: s.optional(s.string()),
      userGroup: s.optional(s.string()),
      dealGroupTotals: s.optional(s.string()),
      dealGroupUsers: s.optional(s.string()),
      configs: s.optional(s.string()),
      dealConnection: s.optional(s.string()),
      userConversationsPermission: s.optional(s.string()),
      seatUser: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
