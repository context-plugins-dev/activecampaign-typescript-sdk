import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionActiondataSchema, type ActionActiondata } from "./action-actiondata.js";

export type ActiondataForm = {
  actions?: ActionActiondata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actiondataFormSchema: Schema<ActiondataForm> = s.object<ActiondataForm>(
  {
    actions: s.optional(s.array(s.lazy(() => actionActiondataSchema))),
  },
  { additionalProperties: s.json() },
);
