import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Note = {
  /** Account note's content */
  note: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noteSchema: Schema<Note> = s.object<Note>(
  {
    note: s.string(),
  },
  { additionalProperties: s.json() },
);
