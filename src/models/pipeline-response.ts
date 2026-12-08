import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PipelineResponse = {
  id: number;
  name: string;
  syncEnabled: boolean;
  syncedAccountsCount: number;
  lastSyncedAt?: Date | null;
  lastSyncedStatus: string;
  lastSyncedError?: string | null;
};

export const pipelineResponseSchema: Schema<PipelineResponse> = s.object<PipelineResponse>({
  id: s.int(),
  name: s.string(),
  syncEnabled: s.boolean(),
  syncedAccountsCount: s.int(),
  lastSyncedAt: s.optionalNullable(s.dateTime()),
  lastSyncedStatus: s.string(),
  lastSyncedError: s.optionalNullable(s.string()),
  _keysMap: {
    syncEnabled: "sync_enabled",
    syncedAccountsCount: "synced_accounts_count",
    lastSyncedAt: "last_synced_at",
    lastSyncedStatus: "last_synced_status",
    lastSyncedError: "last_synced_error",
  },
});
