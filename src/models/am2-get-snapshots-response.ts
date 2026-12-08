import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { am2SnapshotResponseSchema, type Am2SnapshotResponse } from "./am2-snapshot-response.js";

export type Am2GetSnapshotsResponse = {
  /** List of account snapshots for the reseller. */
  snapshots?: Am2SnapshotResponse[] | null;
  /** Next cursor token. Use it as query parameter as ?next_cursor=<cursor>. */
  nextCursor: string;
};

export const am2GetSnapshotsResponseSchema: Schema<Am2GetSnapshotsResponse> =
  s.object<Am2GetSnapshotsResponse>({
    snapshots: s.optionalNullable(s.array(s.lazy(() => am2SnapshotResponseSchema))),
    nextCursor: s.string(),
    _keysMap: {
      nextCursor: "next_cursor",
    },
  });
