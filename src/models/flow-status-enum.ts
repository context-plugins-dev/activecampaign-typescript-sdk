import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `DRAFT` - Draft
 * * `PUBLISHED` - Published
 */
export const FlowStatusEnum = {
  Draft: "DRAFT",
  Published: "PUBLISHED",
} as const;
export type FlowStatusEnum = (typeof FlowStatusEnum)[keyof typeof FlowStatusEnum] | (string & {});

export const flowStatusEnumSchema: EnumSchema<FlowStatusEnum> = s.enumOf<FlowStatusEnum>(FlowStatusEnum);
