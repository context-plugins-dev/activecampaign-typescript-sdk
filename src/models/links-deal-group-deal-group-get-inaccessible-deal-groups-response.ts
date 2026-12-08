import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksDealGroupDealGroupGetInaccessibleDealGroupsResponse = {
  stages?: string;
  dealGroupUsers?: string;
  dealGroupGroups?: string;
  winProbabilityFeatures?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksDealGroupDealGroupGetInaccessibleDealGroupsResponseSchema: Schema<LinksDealGroupDealGroupGetInaccessibleDealGroupsResponse> =
  s.object<LinksDealGroupDealGroupGetInaccessibleDealGroupsResponse>(
    {
      stages: s.optional(s.string()),
      dealGroupUsers: s.optional(s.string()),
      dealGroupGroups: s.optional(s.string()),
      winProbabilityFeatures: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
