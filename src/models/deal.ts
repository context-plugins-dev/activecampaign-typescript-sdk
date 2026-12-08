import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksDealSchema, type LinksDeal } from "./links-deal.js";

export type Deal = {
  owner?: string;
  contact?: string;
  organization?: unknown;
  group?: unknown;
  title?: string;
  nexttaskid?: string;
  currency?: string;
  status?: string;
  links?: LinksDeal;
  id?: string;
  nextTask?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealSchema: Schema<Deal> = s.object<Deal>(
  {
    owner: s.optional(s.string()),
    contact: s.optional(s.string()),
    organization: s.optional(s.unknown()),
    group: s.optional(s.unknown()),
    title: s.optional(s.string()),
    nexttaskid: s.optional(s.string()),
    currency: s.optional(s.string()),
    status: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksDealSchema)),
    id: s.optional(s.string()),
    nextTask: s.optional(s.unknown()),
  },
  { additionalProperties: s.json() },
);
