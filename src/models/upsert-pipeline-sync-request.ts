import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  upsertPipelineSyncTargetRequestSchema,
  type UpsertPipelineSyncTargetRequest,
} from "./upsert-pipeline-sync-target-request.js";

export type UpsertPipelineSyncRequest = {
  syncEnabled: boolean | null;
  target?: UpsertPipelineSyncTargetRequest | null;
};

export const upsertPipelineSyncRequestSchema: Schema<UpsertPipelineSyncRequest> =
  s.object<UpsertPipelineSyncRequest>({
    syncEnabled: s.nullable(s.boolean()),
    target: s.optionalNullable(s.lazy(() => upsertPipelineSyncTargetRequestSchema)),
    _keysMap: {
      syncEnabled: "sync_enabled",
    },
  });
