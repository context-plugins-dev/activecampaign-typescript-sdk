import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksDealGroupDealGroupGetInaccessibleDealGroupsResponseSchema,
  type LinksDealGroupDealGroupGetInaccessibleDealGroupsResponse,
} from "./links-deal-group-deal-group-get-inaccessible-deal-groups-response.js";

export type DealGroupDealGroupGetInaccessibleDealGroupsResponse = {
  title?: string;
  currency?: string;
  autoassign?: string;
  allusers?: string;
  allgroups?: string;
  winProbabilityInitializeDate?: string;
  cdate?: string;
  udate?: string;
  links?: LinksDealGroupDealGroupGetInaccessibleDealGroupsResponse;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupDealGroupGetInaccessibleDealGroupsResponseSchema: Schema<DealGroupDealGroupGetInaccessibleDealGroupsResponse> =
  s.object<DealGroupDealGroupGetInaccessibleDealGroupsResponse>(
    {
      title: s.optional(s.string()),
      currency: s.optional(s.string()),
      autoassign: s.optional(s.string()),
      allusers: s.optional(s.string()),
      allgroups: s.optional(s.string()),
      winProbabilityInitializeDate: s.optional(s.string()),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksDealGroupDealGroupGetInaccessibleDealGroupsResponseSchema)),
      id: s.optional(s.string()),
      _keysMap: {
        winProbabilityInitializeDate: "win_probability_initialize_date",
      },
    },
    { additionalProperties: s.json() },
  );
