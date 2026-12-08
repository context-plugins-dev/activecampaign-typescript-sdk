import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealTaskDealTasksRequest = {
  /** The title to be assigned to the task */
  title?: string;
  /**
   * The name of the relating object. Valid values are `contact` or `deal`. (see relationships
   * table)
   *
   * @default "deal"
   */
  ownerType?: string;
  /** The id of the relational object for this task */
  relid?: number;
  /** Task status means complete or incomplete. 1 is complete and 0 is incomplete. */
  status?: number;
  /** The content describing the task */
  note?: string;
  /** Due date of the task */
  duedate?: string;
  /** The type of the task based on the available Task Types in the account */
  dealTasktype?: number;
  /** The id of an user the task will be assigned to */
  assignee?: number;
  /** Task outcome's id is required at the time of task being completed. */
  outcomeId?: number;
  /** More information about task completion with the outcome selection. */
  outcomeInfo?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTaskDealTasksRequestSchema: Schema<DealTaskDealTasksRequest> =
  s.object<DealTaskDealTasksRequest>(
    {
      title: s.optional(s.string()),
      ownerType: s.defaulted(s.string(), "deal"),
      relid: s.optional(s.int()),
      status: s.optional(s.int()),
      note: s.optional(s.string()),
      duedate: s.optional(s.dateOnly()),
      dealTasktype: s.optional(s.int()),
      assignee: s.optional(s.int()),
      outcomeId: s.optional(s.int()),
      outcomeInfo: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
