import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FiltersDeliverability = {
  Deliveries: "deliveries",
  Failures: "failures",
} as const;
export type FiltersDeliverability =
  | (typeof FiltersDeliverability)[keyof typeof FiltersDeliverability]
  | (string & {});

export const filtersDeliverabilitySchema: EnumSchema<FiltersDeliverability> =
  s.enumOf<FiltersDeliverability>(FiltersDeliverability);
