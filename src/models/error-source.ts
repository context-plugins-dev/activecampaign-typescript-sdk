import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ErrorSource = {
  Ac: "ac",
  Twilio: "twilio",
} as const;
export type ErrorSource = (typeof ErrorSource)[keyof typeof ErrorSource] | (string & {});

export const errorSourceSchema: EnumSchema<ErrorSource> = s.enumOf<ErrorSource>(ErrorSource);
