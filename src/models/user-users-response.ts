import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3UsersApiSchema,
  type LinksActiveCampaignApiV3UsersApi,
} from "./links-active-campaign-api-v3-users-api.js";

export type UserUsersResponse = {
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  lang?: string;
  localZoneid?: string;
  cdate?: string;
  udate?: string;
  links?: LinksActiveCampaignApiV3UsersApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userUsersResponseSchema: Schema<UserUsersResponse> = s.object<UserUsersResponse>(
  {
    username: s.optional(s.string()),
    email: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    lang: s.optional(s.string()),
    localZoneid: s.optional(s.string()),
    cdate: s.optional(s.string()),
    udate: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3UsersApiSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
