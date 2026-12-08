import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypePartnersCrmSyncApi = {
  All: "all",
  Label: "label",
  Manual: "manual",
} as const;
export type TypePartnersCrmSyncApi =
  | (typeof TypePartnersCrmSyncApi)[keyof typeof TypePartnersCrmSyncApi]
  | (string & {});

export const typePartnersCrmSyncApiSchema: EnumSchema<TypePartnersCrmSyncApi> =
  s.enumOf<TypePartnersCrmSyncApi>(TypePartnersCrmSyncApi);
