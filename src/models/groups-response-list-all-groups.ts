import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupWithPAdminSchema, type GroupWithPAdmin } from "./group-with-padmin.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type GroupsResponseListAllGroups = {
  groups?: GroupWithPAdmin[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupsResponseListAllGroupsSchema: Schema<GroupsResponseListAllGroups> =
  s.object<GroupsResponseListAllGroups>(
    {
      groups: s.optional(s.array(s.lazy(() => groupWithPAdminSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
