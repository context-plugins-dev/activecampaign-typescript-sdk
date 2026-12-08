import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavedResponse = {
  /** Title of the saved response being created */
  title: string;
  /** Subject of the saved response being created */
  subject: string;
  /** Body of the saved response being created */
  body: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponseSchema: Schema<SavedResponse> = s.object<SavedResponse>(
  {
    title: s.string(),
    subject: s.string(),
    body: s.string(),
  },
  { additionalProperties: s.json() },
);
