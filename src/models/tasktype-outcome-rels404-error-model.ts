import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TasktypeOutcomeRels404ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRels404ErrorModelSchema: Schema<TasktypeOutcomeRels404ErrorModel> =
  s.object<TasktypeOutcomeRels404ErrorModel>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
