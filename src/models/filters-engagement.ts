import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FiltersEngagement = {
  Clicks: "clicks",
  Replies: "replies",
  OptOuts: "optOuts",
} as const;
export type FiltersEngagement = (typeof FiltersEngagement)[keyof typeof FiltersEngagement] | (string & {});

export const filtersEngagementSchema: EnumSchema<FiltersEngagement> =
  s.enumOf<FiltersEngagement>(FiltersEngagement);
