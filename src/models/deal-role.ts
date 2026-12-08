import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksDealRoleSchema, type LinksDealRole } from "./links-deal-role.js";

export type DealRole = {
  title?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  links?: LinksDealRole;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealRoleSchema: Schema<DealRole> = s.object<DealRole>(
  {
    title: s.optional(s.string()),
    createdTimestamp: s.optional(s.string()),
    updatedTimestamp: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksDealRoleSchema)),
    id: s.optional(s.string()),
    _keysMap: {
      createdTimestamp: "created_timestamp",
      updatedTimestamp: "updated_timestamp",
    },
  },
  { additionalProperties: s.json() },
);
