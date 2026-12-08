import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3GroupsApiSchema,
  type LinksActiveCampaignApiV3GroupsApi,
} from "./links-active-campaign-api-v3-groups-api.js";

export type GroupMemberGroupMembersResponse = {
  /** @default 0 */
  id?: number;
  /** @default 0 */
  groupId?: number;
  /** @default 0 */
  relId?: number;
  /** @default 0 */
  ordernum?: number;
  /** @default 0 */
  createdBy?: number;
  /** @default 0 */
  updatedBy?: number;
  links?: LinksActiveCampaignApiV3GroupsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMemberGroupMembersResponseSchema: Schema<GroupMemberGroupMembersResponse> =
  s.object<GroupMemberGroupMembersResponse>(
    {
      id: s.defaulted(s.int(), 0),
      groupId: s.defaulted(s.int(), 0),
      relId: s.defaulted(s.int(), 0),
      ordernum: s.defaulted(s.int(), 0),
      createdBy: s.defaulted(s.int(), 0),
      updatedBy: s.defaulted(s.int(), 0),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3GroupsApiSchema)),
      _keysMap: {
        groupId: "group_id",
        relId: "rel_id",
        createdBy: "created_by",
        updatedBy: "updated_by",
      },
    },
    { additionalProperties: s.json() },
  );
