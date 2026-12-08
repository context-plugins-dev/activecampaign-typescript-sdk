import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  statusPartnersChildAccountSnapshotsApiSchema,
  type StatusPartnersChildAccountSnapshotsApi,
} from "./status-partners-child-account-snapshots-api.js";

export type AccountCloningStatusResponse = {
  id: string;
  workflowId: string;
  resellerId: number;
  targetAccount: string;
  sourceAccount: string;
  targetAccountId: number;
  sourceAccountId: number;
  startedAt: Date;
  updatedAt: Date;
  status: StatusPartnersChildAccountSnapshotsApi;
  errorMessage?: string | null;
  snapshotId?: number | null;
};

export const accountCloningStatusResponseSchema: Schema<AccountCloningStatusResponse> =
  s.object<AccountCloningStatusResponse>({
    id: s.string(),
    workflowId: s.string(),
    resellerId: s.int(),
    targetAccount: s.string(),
    sourceAccount: s.string(),
    targetAccountId: s.int(),
    sourceAccountId: s.int(),
    startedAt: s.dateTime(),
    updatedAt: s.dateTime(),
    status: statusPartnersChildAccountSnapshotsApiSchema,
    errorMessage: s.optionalNullable(s.string()),
    snapshotId: s.optionalNullable(s.int()),
    _keysMap: {
      workflowId: "workflow_id",
      resellerId: "reseller_id",
      targetAccount: "target_account",
      sourceAccount: "source_account",
      targetAccountId: "target_account_id",
      sourceAccountId: "source_account_id",
      startedAt: "started_at",
      updatedAt: "updated_at",
      errorMessage: "error_message",
      snapshotId: "snapshot_id",
    },
  });
