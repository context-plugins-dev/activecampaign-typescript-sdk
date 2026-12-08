import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Snapshot status from the external AM2 system. */
export const StatusAm2SnapshotResponse = {
  Failed: "failed",
  Success: "success",
  Cancelled: "cancelled",
  InProgress: "in_progress",
} as const;
export type StatusAm2SnapshotResponse =
  | (typeof StatusAm2SnapshotResponse)[keyof typeof StatusAm2SnapshotResponse]
  | (string & {});

export const statusAm2SnapshotResponseSchema: EnumSchema<StatusAm2SnapshotResponse> =
  s.enumOf<StatusAm2SnapshotResponse>(StatusAm2SnapshotResponse);
