import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snapshotSchema, type Snapshot } from "./snapshot.js";

export type SnapshotResponse = {
  snapshot?: Snapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotResponseSchema: Schema<SnapshotResponse> = s.object<SnapshotResponse>(
  {
    snapshot: s.optional(s.lazy(() => snapshotSchema)),
  },
  { additionalProperties: s.json() },
);
