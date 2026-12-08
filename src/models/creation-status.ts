import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Internal snapshot creation status stored in our system. Possible values from
 * CreateSnapshotStatusEnum. Fallbacks to "unknown" when no status is found.
 */
export const CreationStatus = {
  Failed: "failed",
  Success: "success",
  Cancelled: "cancelled",
  InProgress: "in_progress",
  Initialized: "initialized",
  Unknown: "unknown",
} as const;
export type CreationStatus = (typeof CreationStatus)[keyof typeof CreationStatus] | (string & {});

export const creationStatusSchema: EnumSchema<CreationStatus> = s.enumOf<CreationStatus>(CreationStatus);
