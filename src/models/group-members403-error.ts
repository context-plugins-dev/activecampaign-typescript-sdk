import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupMembers403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembers403ErrorSchema: Schema<GroupMembers403Error> = s.object<GroupMembers403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
