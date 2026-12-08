import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaSchema, type Meta } from "./meta.js";

export type AccountsBulkDeleteResponse = {
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsBulkDeleteResponseSchema: Schema<AccountsBulkDeleteResponse> =
  s.object<AccountsBulkDeleteResponse>(
    {
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  );
