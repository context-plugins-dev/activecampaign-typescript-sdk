import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorContactTags404ErrorSchema,
  type ErrorContactTags404Error,
} from "./error-contact-tags404-error.js";

export type Lists403ErrorModel = {
  errors?: ErrorContactTags404Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lists403ErrorModelSchema: Schema<Lists403ErrorModel> = s.object<Lists403ErrorModel>(
  {
    errors: s.optional(s.array(s.lazy(() => errorContactTags404ErrorSchema))),
  },
  { additionalProperties: s.json() },
);
