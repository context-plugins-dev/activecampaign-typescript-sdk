import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Tag = {
  SupportMaterial: "support_material",
  CampaignMaterial: "campaign_material",
  BrandRules: "brand_rules",
  BenchmarkData: "benchmark_data",
  ProductInfo: "product_info",
} as const;
export type Tag = (typeof Tag)[keyof typeof Tag] | (string & {});

export const tagSchema: EnumSchema<Tag> = s.enumOf<Tag>(Tag);
