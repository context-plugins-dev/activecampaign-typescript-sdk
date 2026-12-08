import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { noteSchema, type Note } from "./note.js";

export type AccountsNotesRequest = {
  note?: Note;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsNotesRequestSchema: Schema<AccountsNotesRequest> = s.object<AccountsNotesRequest>(
  {
    note: s.optional(s.lazy(() => noteSchema)),
  },
  { additionalProperties: s.json() },
);
