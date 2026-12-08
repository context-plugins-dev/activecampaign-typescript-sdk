import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorContactTags404ErrorSchema,
  type ErrorContactTags404Error,
} from "./error-contact-tags404-error.js";

export type ContactTags404ErrorCreateContactTag = {
  errors?: ErrorContactTags404Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTags404ErrorCreateContactTagSchema: Schema<ContactTags404ErrorCreateContactTag> =
  s.object<ContactTags404ErrorCreateContactTag>(
    {
      errors: s.optional(s.array(s.lazy(() => errorContactTags404ErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
