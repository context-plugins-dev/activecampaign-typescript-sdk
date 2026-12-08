import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksDealGroupSchema, type LinksDealGroup } from "./links-deal-group.js";

export type DealGroupWithCdate = {
  allgroups?: string;
  allusers?: string;
  autoassign?: string;
  cdate?: string;
  currency?: string;
  id?: string;
  links?: LinksDealGroup;
  stages?: string[];
  title?: string;
  udate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupWithCdateSchema: Schema<DealGroupWithCdate> = s.object<DealGroupWithCdate>(
  {
    allgroups: s.optional(s.string()),
    allusers: s.optional(s.string()),
    autoassign: s.optional(s.string()),
    cdate: s.optional(s.string()),
    currency: s.optional(s.string()),
    id: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksDealGroupSchema)),
    stages: s.optional(s.array(s.string())),
    title: s.optional(s.string()),
    udate: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
