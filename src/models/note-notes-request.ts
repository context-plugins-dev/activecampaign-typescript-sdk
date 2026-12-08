import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NoteNotesRequest = {
  note: string;
  /** Possible Values: Activity, Deal, DealTask, Subscriber, CustomerAccount */
  reltype: string;
  relid: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noteNotesRequestSchema: Schema<NoteNotesRequest> = s.object<NoteNotesRequest>(
  {
    note: s.string(),
    reltype: s.string(),
    relid: s.int(),
  },
  { additionalProperties: s.json() },
);
