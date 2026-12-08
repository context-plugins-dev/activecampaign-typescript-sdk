import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksDealTask = {
  activities?: string;
  automation?: string;
  dealTasktype?: string;
  doneAutomation?: string;
  notes?: string;
  owner?: string;
  taskNotifications?: string;
  user?: string;
  assignee?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksDealTaskSchema: Schema<LinksDealTask> = s.object<LinksDealTask>(
  {
    activities: s.optional(s.string()),
    automation: s.optional(s.string()),
    dealTasktype: s.optional(s.string()),
    doneAutomation: s.optional(s.string()),
    notes: s.optional(s.string()),
    owner: s.optional(s.string()),
    taskNotifications: s.optional(s.string()),
    user: s.optional(s.string()),
    assignee: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
