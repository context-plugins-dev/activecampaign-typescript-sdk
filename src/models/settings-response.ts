import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { syncEverySchema, type SyncEvery } from "./sync-every.js";

export type SettingsResponse = {
  syncEvery: SyncEvery;
};

export const settingsResponseSchema: Schema<SettingsResponse> = s.object<SettingsResponse>({
  syncEvery: syncEverySchema,
  _keysMap: {
    syncEvery: "sync_every",
  },
});
