import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSourceDoSchema, type ErrorSourceDo } from "./error-source-do.js";

export type ErrorDetailDo = {
  code?: string;
  detail?: string;
  source?: ErrorSourceDo;
  status?: string;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDetailDoSchema: Schema<ErrorDetailDo> = s.object<ErrorDetailDo>(
  {
    code: s.optional(s.string()),
    detail: s.optional(s.string()),
    source: s.optional(s.lazy(() => errorSourceDoSchema)),
    status: s.optional(s.string()),
    title: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
