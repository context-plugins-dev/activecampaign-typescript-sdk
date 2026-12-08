import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskNotificationsRequest = {
  /** ID of task */
  dealTask: string;
  /**
   * Amount of time in minutes that a reminder will be sent to a task assignee ahead of task's due
   * date.
   */
  interval: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskNotificationsRequestSchema: Schema<TaskNotificationsRequest> =
  s.object<TaskNotificationsRequest>(
    {
      dealTask: s.string(),
      interval: s.int(),
    },
    { additionalProperties: s.json() },
  );
