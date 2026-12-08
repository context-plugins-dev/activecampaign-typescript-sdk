import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RangeInfo = {
  startDate: string;
  endDate: string;
  timezone: string;
};

export const rangeInfoSchema: Schema<RangeInfo> = s.object<RangeInfo>({
  startDate: s.dateOnly(),
  endDate: s.dateOnly(),
  timezone: s.string(),
  _keysMap: {
    startDate: "start_date",
    endDate: "end_date",
  },
});
