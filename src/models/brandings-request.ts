import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  brandingBrandingsRequestSchema,
  type BrandingBrandingsRequest,
} from "./branding-brandings-request.js";

export type BrandingsRequest = {
  branding?: BrandingBrandingsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandingsRequestSchema: Schema<BrandingsRequest> = s.object<BrandingsRequest>(
  {
    branding: s.optional(s.lazy(() => brandingBrandingsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
