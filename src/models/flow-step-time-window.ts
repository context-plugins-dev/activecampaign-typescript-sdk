import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { weekdayEnumSchema, type WeekdayEnum } from "./weekday-enum.js";

export type FlowStepTimeWindow = {
  weekday: WeekdayEnum;
  isAvailable?: boolean;
  startAt?: Date | null;
  endAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowStepTimeWindowSchema: Schema<FlowStepTimeWindow> = s.object<FlowStepTimeWindow>(
  {
    weekday: weekdayEnumSchema,
    isAvailable: s.optional(s.boolean()),
    startAt: s.optionalNullable(s.dateTime()),
    endAt: s.optionalNullable(s.dateTime()),
    _keysMap: {
      isAvailable: "is_available",
      startAt: "start_at",
      endAt: "end_at",
    },
  },
  { additionalProperties: s.json() },
);
