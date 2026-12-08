import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesSchema, type Attributes } from "./attributes.js";

export type Data = {
  attributes: Attributes;
  /** @default "urlWhitelistings" */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSchema: Schema<Data> = s.object<Data>(
  {
    attributes: attributesSchema,
    type: s.defaulted(s.string(), "urlWhitelistings"),
  },
  { additionalProperties: s.json() },
);
