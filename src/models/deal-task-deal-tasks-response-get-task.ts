import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksDealTaskSchema, type LinksDealTask } from "./links-deal-task.js";
import { ownerSchema, type Owner } from "./owner.js";

export type DealTaskDealTasksResponseGetTask = {
  relid?: string;
  reltype?: string;
  dealTasktype?: string;
  user?: string;
  assignee?: string;
  automation?: unknown;
  cdate?: string;
  duedate?: string;
  edate?: string;
  duration?: string;
  status?: string;
  title?: string;
  note?: string;
  donedate?: unknown;
  doneAutomation?: unknown;
  udate?: string;
  owner?: Owner;
  id?: string;
  /** @default 0 */
  outcomeId?: number;
  outcomeInfo?: string;
  links?: LinksDealTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTaskDealTasksResponseGetTaskSchema: Schema<DealTaskDealTasksResponseGetTask> =
  s.object<DealTaskDealTasksResponseGetTask>(
    {
      relid: s.optional(s.string()),
      reltype: s.optional(s.string()),
      dealTasktype: s.optional(s.string()),
      user: s.optional(s.string()),
      assignee: s.optional(s.string()),
      automation: s.optional(s.unknown()),
      cdate: s.optional(s.string()),
      duedate: s.optional(s.string()),
      edate: s.optional(s.string()),
      duration: s.optional(s.string()),
      status: s.optional(s.string()),
      title: s.optional(s.string()),
      note: s.optional(s.string()),
      donedate: s.optional(s.unknown()),
      doneAutomation: s.optional(s.unknown()),
      udate: s.optional(s.string()),
      owner: s.optional(s.lazy(() => ownerSchema)),
      id: s.optional(s.string()),
      outcomeId: s.defaulted(s.int(), 0),
      outcomeInfo: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksDealTaskSchema)),
    },
    { additionalProperties: s.json() },
  );
