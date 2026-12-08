import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealGroupDealGroupGetInaccessibleDealGroupsResponseSchema,
  type DealGroupDealGroupGetInaccessibleDealGroupsResponse,
} from "./deal-group-deal-group-get-inaccessible-deal-groups-response.js";

export type DealGroupGetInaccessibleDealGroupsResponse = {
  dealGroups?: DealGroupDealGroupGetInaccessibleDealGroupsResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupGetInaccessibleDealGroupsResponseSchema: Schema<DealGroupGetInaccessibleDealGroupsResponse> =
  s.object<DealGroupGetInaccessibleDealGroupsResponse>(
    {
      dealGroups: s.optional(
        s.array(s.lazy(() => dealGroupDealGroupGetInaccessibleDealGroupsResponseSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
