import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentEditorMarkup404ErrorGetEditorMarkup = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentEditorMarkup404ErrorGetEditorMarkupSchema: Schema<ContentEditorMarkup404ErrorGetEditorMarkup> =
  s.object<ContentEditorMarkup404ErrorGetEditorMarkup>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
