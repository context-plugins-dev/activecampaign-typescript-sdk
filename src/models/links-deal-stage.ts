import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksDealStage = {
  group?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksDealStageSchema: Schema<LinksDealStage> = s.object<LinksDealStage>(
  {
    group: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
