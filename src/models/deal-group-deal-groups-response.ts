import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksDealGroupSchema, type LinksDealGroup } from "./links-deal-group.js";

export type DealGroupDealGroupsResponse = {
  /** @default 0 */
  allgroups?: number;
  /** @default 0 */
  allusers?: number;
  /** @default 0 */
  autoassign?: number;
  cdate?: string;
  currency?: string;
  dealGroupGroups?: unknown[];
  dealGroupUsers?: string[];
  id?: string;
  links?: LinksDealGroup;
  stages?: string[];
  title?: string;
  udate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupDealGroupsResponseSchema: Schema<DealGroupDealGroupsResponse> =
  s.object<DealGroupDealGroupsResponse>(
    {
      allgroups: s.defaulted(s.int(), 0),
      allusers: s.defaulted(s.int(), 0),
      autoassign: s.defaulted(s.int(), 0),
      cdate: s.optional(s.string()),
      currency: s.optional(s.string()),
      dealGroupGroups: s.optional(s.array(s.unknown())),
      dealGroupUsers: s.optional(s.array(s.string())),
      id: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksDealGroupSchema)),
      stages: s.optional(s.array(s.string())),
      title: s.optional(s.string()),
      udate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
