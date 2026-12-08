import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealTask = {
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
  relid: number;
  /** Task status means complete or incomplete. 1 is complete and 0 is incomplete. */
  status?: number;
  /** The content describing the task */
  note?: string;
  /** Due date of the task */
  duedate: string;
  /** The type of the task based on the available Task Types in the account */
  dealTasktype: number;
  /** The id of an user the task will be assigned to */
  assignee?: number;
  /** Id of an automation that will be triggered when the task is created. */
  triggerAutomationOnCreate?: number;
  /** Id of an automation that will be triggered when the task is completed. */
  doneAutomation?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTaskSchema: Schema<DealTask> = s.object<DealTask>(
  {
    title: s.optional(s.string()),
    ownerType: s.defaulted(s.string(), "deal"),
    relid: s.int(),
    status: s.optional(s.int()),
    note: s.optional(s.string()),
    duedate: s.dateOnly(),
    dealTasktype: s.int(),
    assignee: s.optional(s.int()),
    triggerAutomationOnCreate: s.optional(s.int()),
    doneAutomation: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
