import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Lists403ErrorDeleteAList = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lists403ErrorDeleteAListSchema: Schema<Lists403ErrorDeleteAList> =
  s.object<Lists403ErrorDeleteAList>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
