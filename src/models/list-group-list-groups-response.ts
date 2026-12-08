import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksListGroupSchema, type LinksListGroup } from "./links-list-group.js";

export type ListGroupListGroupsResponse = {
  /** @default 0 */
  list?: number;
  /** @default 0 */
  group?: number;
  links?: LinksListGroup;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupListGroupsResponseSchema: Schema<ListGroupListGroupsResponse> =
  s.object<ListGroupListGroupsResponse>(
    {
      list: s.defaulted(s.int(), 0),
      group: s.defaulted(s.int(), 0),
      links: s.optional(s.lazy(() => linksListGroupSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
