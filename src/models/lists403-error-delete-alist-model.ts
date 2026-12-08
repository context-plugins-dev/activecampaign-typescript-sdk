import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Lists403ErrorDeleteAListModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lists403ErrorDeleteAListModelSchema: Schema<Lists403ErrorDeleteAListModel> =
  s.object<Lists403ErrorDeleteAListModel>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
