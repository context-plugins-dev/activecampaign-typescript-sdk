import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CategorySegmentsSavedSegmentSummariesApi = {
  Audience: "audience",
} as const;
export type CategorySegmentsSavedSegmentSummariesApi =
  | (typeof CategorySegmentsSavedSegmentSummariesApi)[keyof typeof CategorySegmentsSavedSegmentSummariesApi]
  | (string & {});

export const categorySegmentsSavedSegmentSummariesApiSchema: EnumSchema<CategorySegmentsSavedSegmentSummariesApi> =
  s.enumOf<CategorySegmentsSavedSegmentSummariesApi>(CategorySegmentsSavedSegmentSummariesApi);
