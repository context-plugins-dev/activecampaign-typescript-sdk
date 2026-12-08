import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { creationStatusSchema, type CreationStatus } from "./creation-status.js";
import {
  statusAm2SnapshotResponseSchema,
  type StatusAm2SnapshotResponse,
} from "./status-am2-snapshot-response.js";

export type Am2SnapshotResponse = {
  id: number;
  sourceAccountId: number;
  /** Snapshot status from the external AM2 system. */
  status: StatusAm2SnapshotResponse;
  /**
   * Internal snapshot creation status stored in our system. Possible values from
   * CreateSnapshotStatusEnum. Fallbacks to "unknown" when no status is found.
   */
  creationStatus?: CreationStatus | null;
  name: string;
  /** When the snapshot was created. ISO 8601 date-time format (e.g. 2024-01-01T00:00:00+00:00). */
  createdAt: Date;
  /**
   * When the snapshot was completed. ISO 8601 date-time format (e.g. 2024-01-01T00:00:00+00:00).
   * Null when not yet completed.
   */
  completedAt?: Date | null;
};

export const am2SnapshotResponseSchema: Schema<Am2SnapshotResponse> = s.object<Am2SnapshotResponse>({
  id: s.int(),
  sourceAccountId: s.int(),
  status: statusAm2SnapshotResponseSchema,
  creationStatus: s.optionalNullable(s.lazy(() => creationStatusSchema)),
  name: s.string(),
  createdAt: s.dateTime(),
  completedAt: s.optionalNullable(s.dateTime()),
  _keysMap: {
    sourceAccountId: "source_account_id",
    creationStatus: "creation_status",
    createdAt: "created_at",
    completedAt: "completed_at",
  },
});
