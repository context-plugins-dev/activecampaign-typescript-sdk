import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentEditorMarkupResponse = {
  html?: string;
  css?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentEditorMarkupResponseSchema: Schema<ContentEditorMarkupResponse> =
  s.object<ContentEditorMarkupResponse>(
    {
      html: s.optional(s.string()),
      css: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
