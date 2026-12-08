import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksTasktypeOutcomeRel = {
  tasktype?: string;
  outcome?: string;
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksTasktypeOutcomeRelSchema: Schema<LinksTasktypeOutcomeRel> =
  s.object<LinksTasktypeOutcomeRel>(
    {
      tasktype: s.optional(s.string()),
      outcome: s.optional(s.string()),
      createdBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
