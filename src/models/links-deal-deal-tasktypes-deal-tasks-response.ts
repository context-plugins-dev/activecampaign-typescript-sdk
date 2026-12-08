import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksDealDealTasktypesDealTasksResponse = {
  activities?: string;
  contact?: string;
  contactDeals?: string;
  group?: string;
  nextTask?: string;
  notes?: string;
  organization?: string;
  owner?: string;
  scoreValues?: string;
  stage?: string;
  tasks?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksDealDealTasktypesDealTasksResponseSchema: Schema<LinksDealDealTasktypesDealTasksResponse> =
  s.object<LinksDealDealTasktypesDealTasksResponse>(
    {
      activities: s.optional(s.string()),
      contact: s.optional(s.string()),
      contactDeals: s.optional(s.string()),
      group: s.optional(s.string()),
      nextTask: s.optional(s.string()),
      notes: s.optional(s.string()),
      organization: s.optional(s.string()),
      owner: s.optional(s.string()),
      scoreValues: s.optional(s.string()),
      stage: s.optional(s.string()),
      tasks: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
