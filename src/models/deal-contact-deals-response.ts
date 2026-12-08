import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksDealContactDealsResponseSchema,
  type LinksDealContactDealsResponse,
} from "./links-deal-contact-deals-response.js";

export type DealContactDealsResponse = {
  hash?: string;
  owner?: string;
  contact?: string;
  organization?: unknown;
  group?: string;
  stage?: string;
  title?: string;
  description?: string;
  percent?: string;
  cdate?: string;
  mdate?: string;
  nexttaskid?: unknown;
  value?: string;
  currency?: string;
  winProbability?: unknown;
  winProbabilityMdate?: string;
  status?: string;
  activitycount?: string;
  nextdealid?: string;
  edate?: unknown;
  links?: LinksDealContactDealsResponse;
  id?: string;
  /** @default true */
  isDisabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealContactDealsResponseSchema: Schema<DealContactDealsResponse> =
  s.object<DealContactDealsResponse>(
    {
      hash: s.optional(s.string()),
      owner: s.optional(s.string()),
      contact: s.optional(s.string()),
      organization: s.optional(s.unknown()),
      group: s.optional(s.string()),
      stage: s.optional(s.string()),
      title: s.optional(s.string()),
      description: s.optional(s.string()),
      percent: s.optional(s.string()),
      cdate: s.optional(s.string()),
      mdate: s.optional(s.string()),
      nexttaskid: s.optional(s.unknown()),
      value: s.optional(s.string()),
      currency: s.optional(s.string()),
      winProbability: s.optional(s.unknown()),
      winProbabilityMdate: s.optional(s.string()),
      status: s.optional(s.string()),
      activitycount: s.optional(s.string()),
      nextdealid: s.optional(s.string()),
      edate: s.optional(s.unknown()),
      links: s.optional(s.lazy(() => linksDealContactDealsResponseSchema)),
      id: s.optional(s.string()),
      isDisabled: s.defaulted(s.boolean(), true),
    },
    { additionalProperties: s.json() },
  );
