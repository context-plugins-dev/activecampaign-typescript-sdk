import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type DealsBucket = {
  count: number;
  revenueCents: number;
};

export const dealsBucketSchema: Schema<DealsBucket> = s.object<DealsBucket>({
  count: s.int(),
  revenueCents: s.int(),
  _keysMap: {
    revenueCents: "revenue_cents",
  },
});
