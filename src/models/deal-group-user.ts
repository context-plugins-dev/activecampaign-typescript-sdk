import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksDealGroupUserSchema, type LinksDealGroupUser } from "./links-deal-group-user.js";

export type DealGroupUser = {
  cdate?: unknown;
  dealGroup?: string;
  id?: string;
  links?: LinksDealGroupUser;
  user?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupUserSchema: Schema<DealGroupUser> = s.object<DealGroupUser>(
  {
    cdate: s.optional(s.unknown()),
    dealGroup: s.optional(s.string()),
    id: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksDealGroupUserSchema)),
    user: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
