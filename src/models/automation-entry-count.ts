import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomationEntryCount = {
  id?: string;
  name?: string;
  status?: string;
  hidden?: string;
  contactEntryCount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationEntryCountSchema: Schema<AutomationEntryCount> = s.object<AutomationEntryCount>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    hidden: s.optional(s.string()),
    contactEntryCount: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
