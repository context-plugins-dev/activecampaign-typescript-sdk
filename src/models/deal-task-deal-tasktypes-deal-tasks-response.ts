import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksDealTaskDealTasktypesDealTasksResponseSchema,
  type LinksDealTaskDealTasktypesDealTasksResponse,
} from "./links-deal-task-deal-tasktypes-deal-tasks-response.js";
import { ownerSchema, type Owner } from "./owner.js";

export type DealTaskDealTasktypesDealTasksResponse = {
  automation?: unknown;
  cdate?: string;
  dealTasktype?: string;
  doneAutomation?: unknown;
  donedate?: unknown;
  duedate?: string;
  duration?: string;
  edate?: string;
  id?: string;
  links?: LinksDealTaskDealTasktypesDealTasksResponse;
  note?: string;
  owner?: Owner;
  relid?: string;
  reltype?: string;
  status?: string;
  title?: string;
  udate?: string;
  user?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTaskDealTasktypesDealTasksResponseSchema: Schema<DealTaskDealTasktypesDealTasksResponse> =
  s.object<DealTaskDealTasktypesDealTasksResponse>(
    {
      automation: s.optional(s.unknown()),
      cdate: s.optional(s.string()),
      dealTasktype: s.optional(s.string()),
      doneAutomation: s.optional(s.unknown()),
      donedate: s.optional(s.unknown()),
      duedate: s.optional(s.string()),
      duration: s.optional(s.string()),
      edate: s.optional(s.string()),
      id: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksDealTaskDealTasktypesDealTasksResponseSchema)),
      note: s.optional(s.string()),
      owner: s.optional(s.lazy(() => ownerSchema)),
      relid: s.optional(s.string()),
      reltype: s.optional(s.string()),
      status: s.optional(s.string()),
      title: s.optional(s.string()),
      udate: s.optional(s.string()),
      user: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
