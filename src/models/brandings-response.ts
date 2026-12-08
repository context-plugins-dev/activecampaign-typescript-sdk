import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandingSchema, type Branding } from "./branding.js";

export type BrandingsResponse = {
  branding?: Branding;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandingsResponseSchema: Schema<BrandingsResponse> = s.object<BrandingsResponse>(
  {
    branding: s.optional(s.lazy(() => brandingSchema)),
  },
  { additionalProperties: s.json() },
);
