import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorContactTags422ErrorSchema,
  type ErrorContactTags422Error,
} from "./error-contact-tags422-error.js";

export type ContactTags422ErrorCreateContactTag = {
  errors?: ErrorContactTags422Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTags422ErrorCreateContactTagSchema: Schema<ContactTags422ErrorCreateContactTag> =
  s.object<ContactTags422ErrorCreateContactTag>(
    {
      errors: s.optional(s.array(s.lazy(() => errorContactTags422ErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
