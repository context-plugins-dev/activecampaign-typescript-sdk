import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortByPartnersCrmSyncApi = {
  PipelineName: "pipeline_name",
} as const;
export type SortByPartnersCrmSyncApi =
  | (typeof SortByPartnersCrmSyncApi)[keyof typeof SortByPartnersCrmSyncApi]
  | (string & {});

export const sortByPartnersCrmSyncApiSchema: EnumSchema<SortByPartnersCrmSyncApi> =
  s.enumOf<SortByPartnersCrmSyncApi>(SortByPartnersCrmSyncApi);
