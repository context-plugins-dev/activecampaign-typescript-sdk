import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusPartnersChildAccountSnapshotsApi = {
  Failed: "failed",
  Success: "success",
  Cancelled: "cancelled",
  InProgress: "in_progress",
} as const;
export type StatusPartnersChildAccountSnapshotsApi =
  | (typeof StatusPartnersChildAccountSnapshotsApi)[keyof typeof StatusPartnersChildAccountSnapshotsApi]
  | (string & {});

export const statusPartnersChildAccountSnapshotsApiSchema: EnumSchema<StatusPartnersChildAccountSnapshotsApi> =
  s.enumOf<StatusPartnersChildAccountSnapshotsApi>(StatusPartnersChildAccountSnapshotsApi);
