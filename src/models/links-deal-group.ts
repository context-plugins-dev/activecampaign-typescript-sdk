import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksDealGroup = {
  dealGroupGroups?: string;
  dealGroupUsers?: string;
  stages?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksDealGroupSchema: Schema<LinksDealGroup> = s.object<LinksDealGroup>(
  {
    dealGroupGroups: s.optional(s.string()),
    dealGroupUsers: s.optional(s.string()),
    stages: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
