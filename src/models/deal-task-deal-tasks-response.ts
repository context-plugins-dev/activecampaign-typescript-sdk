import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksDealTaskSchema, type LinksDealTask } from "./links-deal-task.js";
import { ownerSchema, type Owner } from "./owner.js";

export type DealTaskDealTasksResponse = {
  id?: string;
  duedate?: string;
  edate?: string;
  /** @default 0 */
  status?: number;
  title?: unknown;
  note?: string;
  relid?: string;
  reltype?: string;
  dealTasktype?: string;
  cdate?: string;
  udate?: string;
  automation?: unknown;
  doneAutomation?: unknown;
  user?: string;
  assignee?: string;
  owner?: Owner;
  outcomeId?: unknown;
  outcomeInfo?: unknown;
  links?: LinksDealTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTaskDealTasksResponseSchema: Schema<DealTaskDealTasksResponse> =
  s.object<DealTaskDealTasksResponse>(
    {
      id: s.optional(s.string()),
      duedate: s.optional(s.string()),
      edate: s.optional(s.string()),
      status: s.defaulted(s.int(), 0),
      title: s.optional(s.unknown()),
      note: s.optional(s.string()),
      relid: s.optional(s.string()),
      reltype: s.optional(s.string()),
      dealTasktype: s.optional(s.string()),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      automation: s.optional(s.unknown()),
      doneAutomation: s.optional(s.unknown()),
      user: s.optional(s.string()),
      assignee: s.optional(s.string()),
      owner: s.optional(s.lazy(() => ownerSchema)),
      outcomeId: s.optional(s.unknown()),
      outcomeInfo: s.optional(s.unknown()),
      links: s.optional(s.lazy(() => linksDealTaskSchema)),
    },
    { additionalProperties: s.json() },
  );
