import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortSegmentsSavedSegmentSummariesApi = {
  UpdatedDate: "updated_date",
  UpdatedDate2: "-updated_date",
  Name: "name",
  Name2: "-name",
  Recent: "recent",
  Recent2: "-recent",
  LastTotal: "last_total",
  LastTotal2: "-last_total",
  LastActiveTotal: "last_active_total",
  LastActiveTotal2: "-last_active_total",
} as const;
export type SortSegmentsSavedSegmentSummariesApi =
  | (typeof SortSegmentsSavedSegmentSummariesApi)[keyof typeof SortSegmentsSavedSegmentSummariesApi]
  | (string & {});

export const sortSegmentsSavedSegmentSummariesApiSchema: EnumSchema<SortSegmentsSavedSegmentSummariesApi> =
  s.enumOf<SortSegmentsSavedSegmentSummariesApi>(SortSegmentsSavedSegmentSummariesApi);
