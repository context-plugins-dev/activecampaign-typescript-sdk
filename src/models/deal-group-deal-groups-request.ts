import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealGroupDealGroupsRequest = {
  /** Pipeline's title */
  title?: string;
  /** Default currency to assign to new deals that belong to this deal group. */
  currency?: string;
  /**
   * Whether all user groups have permission to manage this pipeline. Can be either `1` or `0`. If
   * `1`, all user groups can manage this pipeline. If `0`, only user groups in `dealGroup.groups`
   * parameter can manage this pipeline.
   *
   * @default 1
   */
  allgroups?: number;
  /**
   * Whether new deals get auto-assigned to all users. Can be either `1` or `0`. If `1`, new deals
   * are auto-assigned to all users unless auto-assign is disabled. If `0`, new deals are
   * auto-assigned to only the users in `dealGroup.users` parameter.
   *
   * @default 0
   */
  allusers?: number;
  /**
   * Deal auto-assign option. Can be one of `0`, `1`, and `2`. If `0`, auto-assign is disabled. If
   * `1`, Round Robin method is used to auto-assign new deals. If `2`, deals are distributed based
   * on deal values.
   *
   * @default 1
   */
  autoassign?: number;
  /** List of user ids to auto-assign new deals to unless auto-assign option is disabled. */
  users?: string[];
  /** List of user group ids to allow managing this pipeline. */
  groups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupDealGroupsRequestSchema: Schema<DealGroupDealGroupsRequest> =
  s.object<DealGroupDealGroupsRequest>(
    {
      title: s.optional(s.string()),
      currency: s.optional(s.string()),
      allgroups: s.defaulted(s.int(), 1),
      allusers: s.defaulted(s.int(), 0),
      autoassign: s.defaulted(s.int(), 1),
      users: s.optional(s.array(s.string())),
      groups: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
