import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OwnerNote = {
  type?: string;
  /** @default 0 */
  id?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerNoteSchema: Schema<OwnerNote> = s.object<OwnerNote>(
  {
    type: s.optional(s.string()),
    id: s.defaulted(s.int(), 0),
  },
  { additionalProperties: s.json() },
);
