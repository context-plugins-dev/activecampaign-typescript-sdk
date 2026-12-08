import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { syncEverySchema, type SyncEvery } from "./sync-every.js";

export type UpdateSettingsRequest = {
  syncEvery: SyncEvery;
};

export const updateSettingsRequestSchema: Schema<UpdateSettingsRequest> = s.object<UpdateSettingsRequest>({
  syncEvery: syncEverySchema,
  _keysMap: {
    syncEvery: "sync_every",
  },
});
