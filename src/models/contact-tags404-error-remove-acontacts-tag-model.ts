import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactTags404ErrorRemoveAContactsTagModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTags404ErrorRemoveAContactsTagModelSchema: Schema<ContactTags404ErrorRemoveAContactsTagModel> =
  s.object<ContactTags404ErrorRemoveAContactsTagModel>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
