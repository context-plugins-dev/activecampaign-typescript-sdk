import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksGroupSchema, type LinksGroup } from "./links-group.js";

export type GroupGroupsResponse = {
  title?: string;
  /** @default 0 */
  pAdmin?: number;
  links?: LinksGroup;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupGroupsResponseSchema: Schema<GroupGroupsResponse> = s.object<GroupGroupsResponse>(
  {
    title: s.optional(s.string()),
    pAdmin: s.defaulted(s.int(), 0),
    links: s.optional(s.lazy(() => linksGroupSchema)),
    id: s.optional(s.string()),
    _keysMap: {
      pAdmin: "p_admin",
    },
  },
  { additionalProperties: s.json() },
);
