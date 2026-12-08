import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupMembers404ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembers404ErrorModelSchema: Schema<GroupMembers404ErrorModel> =
  s.object<GroupMembers404ErrorModel>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
