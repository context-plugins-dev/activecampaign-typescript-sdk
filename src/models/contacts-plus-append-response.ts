import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { plusAppendSchema, type PlusAppend } from "./plus-append.js";

export type ContactsPlusAppendResponse = {
  plusAppend?: PlusAppend;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsPlusAppendResponseSchema: Schema<ContactsPlusAppendResponse> =
  s.object<ContactsPlusAppendResponse>(
    {
      plusAppend: s.optional(s.lazy(() => plusAppendSchema)),
    },
    { additionalProperties: s.json() },
  );
