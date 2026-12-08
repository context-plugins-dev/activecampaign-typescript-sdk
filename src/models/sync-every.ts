import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SyncEvery = {
  Never: "never",
  Hour: "hour",
  Day: "day",
} as const;
export type SyncEvery = (typeof SyncEvery)[keyof typeof SyncEvery] | (string & {});

export const syncEverySchema: EnumSchema<SyncEvery> = s.enumOf<SyncEvery>(SyncEvery);
