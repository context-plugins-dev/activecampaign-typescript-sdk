import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactTags404ErrorRemoveAContactsTag = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTags404ErrorRemoveAContactsTagSchema: Schema<ContactTags404ErrorRemoveAContactsTag> =
  s.object<ContactTags404ErrorRemoveAContactsTag>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
