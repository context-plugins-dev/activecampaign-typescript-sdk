import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorGroupMembers404ErrorSchema,
  type ErrorGroupMembers404Error,
} from "./error-group-members404-error.js";

export type GroupMembers404ErrorWithErrorsModel = {
  errors?: ErrorGroupMembers404Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembers404ErrorWithErrorsModelSchema: Schema<GroupMembers404ErrorWithErrorsModel> =
  s.object<GroupMembers404ErrorWithErrorsModel>(
    {
      errors: s.optional(s.array(s.lazy(() => errorGroupMembers404ErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
