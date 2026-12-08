import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Contacts404ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contacts404ErrorModelSchema: Schema<Contacts404ErrorModel> = s.object<Contacts404ErrorModel>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
