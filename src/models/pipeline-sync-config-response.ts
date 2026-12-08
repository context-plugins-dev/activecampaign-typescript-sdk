import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  pipelineSyncTargetResponseSchema,
  type PipelineSyncTargetResponse,
} from "./pipeline-sync-target-response.js";

export type PipelineSyncConfigResponse = {
  id: number;
  syncEnabled: boolean;
  target: PipelineSyncTargetResponse;
};

export const pipelineSyncConfigResponseSchema: Schema<PipelineSyncConfigResponse> =
  s.object<PipelineSyncConfigResponse>({
    id: s.int(),
    syncEnabled: s.boolean(),
    target: pipelineSyncTargetResponseSchema,
    _keysMap: {
      syncEnabled: "sync_enabled",
    },
  });
