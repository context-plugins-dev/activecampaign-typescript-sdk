import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type Actiondata = {
  actions?: Action[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actiondataSchema: Schema<Actiondata> = s.object<Actiondata>(
  {
    actions: s.optional(s.array(s.lazy(() => actionSchema))),
  },
  { additionalProperties: s.json() },
);
